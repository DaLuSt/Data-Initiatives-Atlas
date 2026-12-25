#!/usr/bin/env python3
"""Tests for tools/linkedin_ideas.py and .github/workflows/linkedin-ideas.yml. No network.

    python tools/test_linkedin_ideas.py
"""

from __future__ import annotations

import datetime as dt
import io
import json
import re
import sys
import tempfile
import unittest
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path
from zoneinfo import ZoneInfo

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "tools"))

import linkedin_ideas as li  # noqa: E402
import linkedin_post as lp  # noqa: E402

AMS = ZoneInfo("Europe/Amsterdam")
TRUSTED = {"github-actions", "daluSt".lower()}

BANK = """# Posts

## 2. Latest

```text
Not an idea post.
```

## 3. Idea posts: a title

Preamble with ### Post 99. nothing

### Post 1. First

*Kind: Fact. Atlas entities: A.*

```text
First text
```

*Check before posting: a date moves.*

### Post 2. Second

```text
Second text
```

### Post 3. Third

```text
Third text
```

### Post 4. Fourth

```text
Fourth text
```

*Hold: pulled by the owner.*

## Before posting

```text
Not a post either.
```
"""


def comment(body, author="github-actions"):
    return {"author": {"login": author}, "body": body}


def at(y, m, d, hh=12, mm=0):
    return dt.datetime(y, m, d, hh, mm, tzinfo=AMS)


def saturday():
    return dt.date(2026, 11, 21)  # a Saturday: always a posting day


def drawn_weekday(day):
    """The date of the second posting day (Monday to Friday) drawn for `day`'s week."""
    monday = day - dt.timedelta(days=day.weekday())
    return monday + dt.timedelta(days=li.week_day(day))


class TestParseBank(unittest.TestCase):
    def test_reads_only_section_3_in_order(self):
        ideas = li.parse_bank(BANK)
        self.assertEqual([i.number for i in ideas], [1, 2, 3, 4])
        self.assertEqual(ideas[1].text, "Second text\n")
        self.assertEqual(ideas[0].title, "First")

    def test_a_check_or_hold_line_holds_the_post(self):
        held = {i.number: i.hold for i in li.parse_bank(BANK)}
        self.assertEqual(held, {1: True, 2: False, 3: False, 4: True})

    def test_a_missing_section_is_an_error(self):
        with self.assertRaises(li.IdeaError):
            li.parse_bank("# nothing\n")

    def test_a_post_without_a_text_block_is_an_error(self):
        with self.assertRaisesRegex(li.IdeaError, "post 1 has no"):
            li.parse_bank("## 3. Idea posts\n\n### Post 1. X\n\nno block\n")

    def test_duplicate_numbers_are_an_error(self):
        md = "## 3. Idea posts\n\n### Post 1. X\n\n```text\na\n```\n\n### Post 1. Y\n\n```text\nb\n```\n"
        with self.assertRaisesRegex(li.IdeaError, "same number"):
            li.parse_bank(md)


class TestTheRealBank(unittest.TestCase):
    """The workflow reads docs/linkedin-page-posts.md: editing it must not break it."""

    @classmethod
    def setUpClass(cls):
        cls.ideas = li.load_bank()

    def test_there_are_posts_and_enough_in_the_rotation(self):
        self.assertGreaterEqual(len(self.ideas), 45)
        self.assertGreaterEqual(sum(not i.hold for i in self.ideas), 10)

    def test_numbers_run_from_1_without_gaps(self):
        self.assertEqual([i.number for i in self.ideas], list(range(1, len(self.ideas) + 1)))

    def test_every_post_fits_linkedin_and_is_plain_text(self):
        for i in self.ideas:
            self.assertLessEqual(len(i.text), lp.LIMIT, i.number)
            self.assertNotIn("```", i.text, i.number)
            self.assertNotIn("**", i.text, i.number)

    def test_every_post_has_a_title_and_a_question_or_closing_line(self):
        for i in self.ideas:
            self.assertTrue(i.title.strip(), i.number)
            self.assertGreater(len(i.text.strip().splitlines()), 4, i.number)

    def test_the_text_survives_the_poster_escaping_check(self):
        for i in self.ideas:
            lp.escape_commentary(i.text)  # must not raise


class TestTargetTime(unittest.TestCase):
    def test_always_from_16_00_to_19_44(self):
        day = dt.date(2026, 1, 1)
        for n in range(1500):
            m = li.target_minute(day + dt.timedelta(days=n))
            self.assertGreaterEqual(m, 16 * 60)
            self.assertLess(m, 19 * 60 + 45)

    def test_a_full_wake_up_step_is_left_before_20_00(self):
        # The run that catches a drawn minute comes at most 15 minutes later, still before 20:00.
        self.assertEqual(li.WINDOW_END - li.DRAW_END, li.WAKE_EVERY)
        self.assertEqual((li.WINDOW_START, li.WINDOW_END), (16 * 60, 20 * 60))

    def test_the_same_day_gives_the_same_time(self):
        self.assertEqual(li.target_minute(saturday()), li.target_minute(saturday()))

    def test_it_is_spread_over_the_window_and_not_a_constant(self):
        times = {li.target_minute(dt.date(2026, 1, 1) + dt.timedelta(days=n)) for n in range(400)}
        self.assertGreater(len(times), 150)
        self.assertEqual({t // 60 for t in times}, {16, 17, 18, 19})

    def test_a_different_salt_gives_a_different_draw(self):
        days = [dt.date(2026, 1, 1) + dt.timedelta(days=n) for n in range(30)]
        self.assertNotEqual([li.target_minute(d) for d in days], [li.target_minute(d, "x") for d in days])

    def test_hhmm(self):
        self.assertEqual(li.hhmm(16 * 60 + 5), "16:05")


class TestPostDays(unittest.TestCase):
    WEEKS = [dt.date(2026, 1, 5) + dt.timedelta(weeks=n) for n in range(200)]  # Mondays

    def test_saturday_is_always_a_posting_day(self):
        for monday in self.WEEKS:
            self.assertEqual(li.post_days(monday)[1], li.SATURDAY)

    def test_the_second_day_is_a_weekday_and_the_same_all_week(self):
        for monday in self.WEEKS:
            days = {li.week_day(monday + dt.timedelta(days=k)) for k in range(7)}
            self.assertEqual(len(days), 1, monday)
            self.assertIn(days.pop(), range(0, 5))

    def test_every_weekday_comes_up_and_it_is_not_a_constant(self):
        drawn = [li.week_day(monday) for monday in self.WEEKS]
        for wd in range(5):
            self.assertGreater(drawn.count(wd), 20, li.DAY_NAMES[wd])

    def test_a_different_salt_gives_a_different_draw(self):
        self.assertNotEqual([li.week_day(m) for m in self.WEEKS], [li.week_day(m, "x") for m in self.WEEKS])

    def test_the_week_is_the_iso_week(self):
        # 2026-12-31 (Thursday) and 2027-01-02 (Saturday) are in the same ISO week, 2026-W53.
        self.assertEqual(li.week_day(dt.date(2026, 12, 31)), li.week_day(dt.date(2027, 1, 2)))


class TestHolidays(unittest.TestCase):
    def test_easter(self):
        for year, day in ((2024, (3, 31)), (2025, (4, 20)), (2026, (4, 5)), (2027, (3, 28)), (2038, (4, 25))):
            self.assertEqual(li.easter(year), dt.date(year, *day), year)

    def test_the_holidays_of_2027(self):
        self.assertEqual(sorted(li.holidays(2027)), [dt.date(2027, m, d) for m, d in (
            (1, 1), (3, 26), (3, 29), (4, 27), (5, 5), (5, 6), (5, 17), (12, 25), (12, 26))])

    def test_kings_day_moves_to_the_26th_when_the_27th_is_a_sunday(self):
        self.assertIn(dt.date(2025, 4, 26), li.holidays(2025))
        self.assertNotIn(dt.date(2025, 4, 27), li.holidays(2025))

    def test_no_holiday_is_ever_a_posting_day(self):
        for year in range(2026, 2036):
            for day in li.holidays(year):
                self.assertFalse(li.is_posting_day(day), day)

    def test_a_holiday_post_moves_to_the_next_free_day(self):
        # Saturday 26 December 2026 is Boxing Day: its post goes on Sunday the 27th.
        self.assertTrue(li.drawn_posting_day(dt.date(2026, 12, 26)))
        self.assertTrue(li.is_posting_day(dt.date(2026, 12, 27)))
        # Friday 1 January 2027 is drawn and a holiday; Saturday the 2nd keeps its own post,
        # so the moved one goes on Sunday the 3rd.
        self.assertTrue(li.drawn_posting_day(dt.date(2027, 1, 1)))
        self.assertEqual(li.moved_to(dt.date(2027, 1, 1)), dt.date(2027, 1, 3))
        self.assertTrue(li.is_posting_day(dt.date(2027, 1, 2)))
        self.assertTrue(li.is_posting_day(dt.date(2027, 1, 3)))

    def test_decide_says_holiday_and_posts_on_the_moved_day(self):
        ideas = li.parse_bank(BANK)
        hol = li.decide(ideas, [], at(2026, 12, 26, 19, 59), trusted=TRUSTED)
        self.assertFalse(hol.due)
        self.assertIn("public holiday", hol.reason)
        m = li.target_minute(dt.date(2026, 12, 27)) + 1
        moved = li.decide(ideas, [], dt.datetime(2026, 12, 27, m // 60, m % 60, tzinfo=AMS), trusted=TRUSTED)
        self.assertTrue(moved.due)


class TestLedger(unittest.TestCase):
    def test_reads_posted_and_failed_lines_from_trusted_authors(self):
        posted, days = li.ledger([
            comment("Posted idea post 2 on 2026-11-17: https://x/"),
            comment("Failed idea post 3 on 2026-11-19: why"),
        ], TRUSTED)
        self.assertEqual(posted, {2})
        self.assertEqual(days, {dt.date(2026, 11, 17), dt.date(2026, 11, 19)})

    def test_a_stranger_cannot_skip_a_post_or_block_a_day(self):
        posted, days = li.ledger([comment("Posted idea post 2 on 2026-11-17: x", author="stranger")], TRUSTED)
        self.assertEqual((posted, days), (set(), set()))

    def test_the_owner_can_mark_a_post_done_by_hand(self):
        posted, _ = li.ledger([comment("Posted idea post 5 on 2026-11-17: by hand", author="DaLuSt")], TRUSTED)
        self.assertEqual(posted, {5})

    def test_other_comments_and_missing_fields_are_ignored(self):
        posted, days = li.ledger([{"body": None}, {"author": None, "body": "hi"}, comment("hello")], TRUSTED)
        self.assertEqual((posted, days), (set(), set()))


class TestDecide(unittest.TestCase):
    IDEAS = li.parse_bank(BANK)

    def decide(self, now, comments=(), **kw):
        return li.decide(self.IDEAS, list(comments), now, trusted=TRUSTED, **kw)

    def after_target(self, day, extra_minutes=1):
        m = li.target_minute(day) + extra_minutes
        return dt.datetime(day.year, day.month, day.day, m // 60, m % 60, tzinfo=AMS)

    def test_due_on_a_saturday_once_the_drawn_time_has_passed(self):
        d = self.decide(self.after_target(saturday()))
        self.assertTrue(d.due)
        self.assertEqual(d.number, 2)  # post 1 is held

    def test_not_due_before_the_drawn_time(self):
        m = li.target_minute(saturday()) - 1
        d = self.decide(dt.datetime(2026, 11, 21, m // 60, m % 60, tzinfo=AMS))
        self.assertFalse(d.due)
        self.assertIn("too early", d.reason)

    def test_due_on_the_drawn_weekday_and_not_on_other_days(self):
        wd = drawn_weekday(saturday())
        self.assertTrue(self.decide(self.after_target(wd)).due)
        monday = saturday() - dt.timedelta(days=5)
        for k in range(7):
            day = monday + dt.timedelta(days=k)
            if day in (wd, saturday()):
                continue
            d = self.decide(at(day.year, day.month, day.day, 19, 59))
            self.assertFalse(d.due, day.strftime("%a"))
            self.assertIn("not a posting day", d.reason)
            self.assertIn(f"{li.DAY_NAMES[wd.weekday()]} and Saturday", d.reason)

    def test_only_one_attempt_a_day(self):
        now = self.after_target(saturday(), 10)
        for body in ("Posted idea post 2 on 2026-11-21: x", "Failed idea post 2 on 2026-11-21: x"):
            self.assertFalse(self.decide(now, [comment(body)]).due, body)

    def test_the_next_post_skips_posted_and_held_ones(self):
        now = self.after_target(saturday())
        d = self.decide(now, [comment("Posted idea post 2 on 2026-11-14: x")])
        self.assertEqual(d.number, 3)  # 1 and 4 are held, 2 is posted

    def test_a_failed_post_is_tried_again_next_time(self):
        now = self.after_target(saturday())
        d = self.decide(now, [comment("Failed idea post 2 on 2026-11-14: token")])
        self.assertEqual(d.number, 2)

    def test_a_late_run_catches_up_until_midnight(self):
        # GitHub started the only run of Friday 27 November 2026 at 23:36 local time.
        for h, m in ((20, 5), (23, 36), (23, 59)):
            d = self.decide(at(2026, 11, 21, h, m))
            self.assertTrue(d.due, (h, m))
            self.assertIn("catching up", d.reason)

    def test_catching_up_still_makes_one_attempt_a_day(self):
        d = self.decide(at(2026, 11, 21, 23, 36), [comment("Failed idea post 2 on 2026-11-21: x")])
        self.assertFalse(d.due)

    def test_an_empty_queue_is_reported_and_posts_nothing(self):
        done = [comment("Posted idea post 2 on 2026-11-10: x"), comment("Posted idea post 3 on 2026-11-12: x")]
        d = self.decide(self.after_target(saturday()), done)
        self.assertFalse(d.due)
        self.assertIn("queue is empty", d.reason)

    def test_force_ignores_day_time_and_todays_attempt_but_not_the_queue(self):
        self.assertTrue(self.decide(at(2026, 11, 15, 3, 0), force=True).due)  # a Sunday at 03:00
        self.assertTrue(self.decide(at(2026, 11, 21, 9, 0), [comment("Failed idea post 2 on 2026-11-21: x")], force=True).due)
        done = [comment("Posted idea post 2 on 2026-11-10: x"), comment("Posted idea post 3 on 2026-11-12: x")]
        self.assertFalse(self.decide(at(2026, 11, 21, 9, 0), done, force=True).due)

    def test_the_decision_names_the_day_and_the_time(self):
        d = self.decide(self.after_target(saturday()))
        self.assertEqual(d.date, "2026-11-21")
        self.assertRegex(d.target, r"^1[6-9]:\d\d$")

    def test_a_week_has_exactly_two_posting_days_and_one_post_each(self):
        # Walk a whole week in 15-minute steps: exactly two posts, on the drawn weekday and on
        # Saturday, each after its drawn time, with the ledger growing as the workflow writes it.
        comments, posts = [], []
        start = dt.datetime(2026, 11, 16, 0, 0, tzinfo=AMS)
        for step in range(7 * 24 * 4):
            now = start + dt.timedelta(minutes=15 * step)
            d = self.decide(now, comments)
            if d.due:
                posts.append((now, d.number))
                comments.append(comment(li.record_line("posted", d.number, d.date, "https://x/")))
        self.assertEqual(len(posts), 2)
        self.assertEqual([p[0].date() for p in posts], [drawn_weekday(saturday()), saturday()])
        for now, _ in posts:
            minute = now.hour * 60 + now.minute
            self.assertGreaterEqual(minute, li.target_minute(now.date()))
            self.assertLess(minute - li.target_minute(now.date()), 15)
            self.assertLess(minute, 20 * 60)
        self.assertEqual([p[1] for p in posts], [2, 3])

    def test_a_year_of_the_real_cron_gives_two_posts_every_week_between_16_and_20(self):
        # Wake exactly when the workflow's cron does (UTC: every 15 minutes, 14:00-18:45, every
        # day), across both clock changes: every ISO week gets its two posts, none is missed, and
        # none goes out on a public holiday.
        extra = "".join(f"### Post {n}. T{n}\n\n```text\nText {n}\n```\n\n" for n in range(10, 200))
        many = li.parse_bank(BANK.replace("## Before posting", extra + "## Before posting"))
        comments, posts = [], []
        utc = dt.timezone.utc
        day = dt.date(2026, 1, 5)  # a Monday
        for _ in range(52 * 7):
            for hour in range(14, 19):
                for minute in (0, 15, 30, 45):
                    now = dt.datetime(day.year, day.month, day.day, hour, minute, tzinfo=utc).astimezone(AMS)
                    d = li.decide(many, comments, now, trusted=TRUSTED)
                    if d.due:
                        posts.append(now)
                        comments.append(comment(li.record_line("posted", d.number, d.date, "x")))
            day += dt.timedelta(days=1)
        weeks = {}
        for now in posts:
            weeks.setdefault(now.date().isocalendar()[:2], []).append(now)
            self.assertTrue(16 * 60 <= now.hour * 60 + now.minute < 20 * 60, now)
        self.assertEqual(len(weeks), 52)
        for key, times in weeks.items():
            self.assertEqual(len(times), 2, key)
            for t in times:
                self.assertFalse(li.is_holiday(t.date()), t)
                self.assertTrue(li.is_posting_day(t.date()), t)

    def test_the_summer_and_winter_clocks_both_fall_inside_the_cron_hours(self):
        # The cron fires 14:00-18:45 UTC. The first and last drawn local minutes, 16:00 and 19:44,
        # must be covered in winter (UTC+1) and in summer (UTC+2) time.
        for month in (1, 7):
            for local in (16 * 60, 19 * 60 + 44):
                when = dt.datetime(2026, month, 15, local // 60, local % 60, tzinfo=AMS)
                utc = when.astimezone(dt.timezone.utc)
                self.assertTrue(14 <= utc.hour <= 18, (month, local, utc))


class TestRecordLine(unittest.TestCase):
    def test_the_line_is_what_the_ledger_reads(self):
        line = li.record_line("posted", 12, "2026-11-17", "https://x/")
        self.assertEqual(line, "Posted idea post 12 on 2026-11-17: https://x/")
        self.assertEqual(li.ledger([comment(line)], TRUSTED), ({12}, {dt.date(2026, 11, 17)}))
        self.assertEqual(li.ledger([comment(li.record_line("failed", 3, "2026-11-19", "why\nnow"))], TRUSTED),
                         (set(), {dt.date(2026, 11, 19)}))

    def test_a_bad_kind_or_date_is_refused(self):
        with self.assertRaises(li.IdeaError):
            li.record_line("done", 1, "2026-11-17", "x")
        with self.assertRaises(ValueError):
            li.record_line("posted", 1, "17-11-2026", "x")

    def test_long_text_is_cut(self):
        self.assertLessEqual(len(li.record_line("failed", 1, "2026-11-17", "x" * 1000)), 400)


class TestMain(unittest.TestCase):
    def run_main(self, argv):
        out, err = io.StringIO(), io.StringIO()
        with redirect_stdout(out), redirect_stderr(err):
            code = li.main(argv)
        return code, out.getvalue(), err.getvalue()

    def bank_file(self):
        f = tempfile.NamedTemporaryFile("w", suffix=".md", delete=False, encoding="utf-8")
        f.write(BANK)
        f.close()
        return f.name

    def comments_file(self, comments):
        f = tempfile.NamedTemporaryFile("w", suffix=".json", delete=False, encoding="utf-8")
        json.dump({"comments": comments}, f)
        f.close()
        return f.name

    def test_decide_prints_key_value_lines_for_the_output_file(self):
        m = li.target_minute(saturday()) + 5
        now = f"2026-11-21T{m // 60:02d}:{m % 60:02d}:00"
        code, out, _ = self.run_main(["--bank", self.bank_file(), "decide", "--comments-file",
                                      self.comments_file([]), "--now", now])
        self.assertEqual(code, 0)
        lines = dict(l.split("=", 1) for l in out.strip().splitlines())
        self.assertEqual(set(lines), {"due", "number", "date", "target", "days", "reason"})
        self.assertEqual((lines["due"], lines["number"], lines["date"]), ("true", "2", "2026-11-21"))
        self.assertTrue(lines["days"].endswith(" and Saturday"), lines["days"])

    def test_decide_when_not_due_prints_an_empty_number(self):
        code, out, _ = self.run_main(["--bank", self.bank_file(), "decide", "--comments-file",
                                      self.comments_file([]), "--now", "2026-11-15T12:00:00"])
        self.assertEqual(code, 0)
        self.assertIn("due=false\nnumber=\n", out)

    def test_decide_reads_a_bare_list_of_comments_too(self):
        f = tempfile.NamedTemporaryFile("w", suffix=".json", delete=False)
        json.dump([], f)
        f.close()
        code, _, _ = self.run_main(["--bank", self.bank_file(), "decide", "--comments-file", f.name,
                                    "--now", "2026-11-15T12:00:00"])
        self.assertEqual(code, 0)

    def test_text_prints_the_post_and_an_unknown_number_fails(self):
        self.assertEqual(self.run_main(["--bank", self.bank_file(), "text", "3"])[:2], (0, "Third text\n"))
        code, _, err = self.run_main(["--bank", self.bank_file(), "text", "9"])
        self.assertEqual(code, 2)
        self.assertIn("no post 9", err)

    def test_queue_lists_the_posts_with_their_state(self):
        code, out, _ = self.run_main(["--bank", self.bank_file(), "queue"])
        self.assertEqual(code, 0)
        self.assertRegex(out, r"HELD\s+1")
        self.assertRegex(out, r"next\s+2")
        self.assertRegex(out, r"queued\s+3")
        self.assertIn("2 of 4 posts are in the rotation", out)

    def test_record_prints_the_line(self):
        code, out, _ = self.run_main(["record", "posted", "--number", "7", "--date", "2026-11-17", "--text", "L"])
        self.assertEqual((code, out), (0, "Posted idea post 7 on 2026-11-17: L\n"))

    def test_a_bad_bank_exits_2(self):
        f = tempfile.NamedTemporaryFile("w", suffix=".md", delete=False)
        f.write("# nothing")
        f.close()
        self.assertEqual(self.run_main(["--bank", f.name, "queue"])[0], 2)


class TestWorkflow(unittest.TestCase):
    TEXT = (REPO_ROOT / ".github" / "workflows" / "linkedin-ideas.yml").read_text(encoding="utf-8")

    @classmethod
    def setUpClass(cls):
        import yaml
        cls.wf = yaml.safe_load(cls.TEXT)
        cls.on = cls.wf.get("on", cls.wf.get(True))
        cls.decide, cls.post = cls.wf["jobs"]["decide"], cls.wf["jobs"]["post"]

    def step(self, job, name):
        return next(s for s in job["steps"] if s.get("name") == name)

    def test_it_runs_every_15_minutes_every_day(self):
        # Every day, Sundays included: a post moved off a public holiday can land on a Sunday.
        sched = self.on["schedule"][0]
        minute, hour, dom, month, dow = sched["cron"].split()
        self.assertEqual((minute, dom, month, dow), (f"*/{li.WAKE_EVERY}", "*", "*", "*"))
        self.assertEqual(hour, "14-18")

    def test_the_cron_hours_cover_16_to_20_in_amsterdam(self):
        lo, hi = (int(x) for x in self.on["schedule"][0]["cron"].split()[1].split("-"))
        self.assertLessEqual(lo, 16 - 2)  # 16:00 in summer time is 14:00 UTC
        self.assertGreaterEqual(hi, 18)   # 19:44 in winter time is 18:44 UTC, summer 17:44

    def test_the_evening_catch_up_wake_ups_stay_on_the_same_local_day(self):
        self.assertEqual(len(self.on["schedule"]), 2)
        minute, hours, dom, month, dow = self.on["schedule"][1]["cron"].split()
        self.assertEqual((dom, month, dow), ("*", "*", "*"))
        lo, hi = (int(x) for x in hours.split("-"))
        for month_ in (1, 7):  # winter and summer time
            for hour in (lo, hi):
                utc = dt.datetime(2026, month_, 15, hour, int(minute), tzinfo=dt.timezone.utc)
                local = utc.astimezone(li.ZoneInfo(li.DEFAULT_TZ))
                self.assertEqual(local.date(), utc.date(), (month_, hour))
                self.assertGreaterEqual(local.hour * 60 + local.minute, li.WINDOW_END, (month_, hour))

    def test_it_cannot_be_started_by_a_pull_request_or_a_push(self):
        self.assertEqual(set(self.on), {"schedule", "workflow_dispatch"})

    def test_a_manual_run_is_a_dry_run_by_default(self):
        self.assertIs(self.on["workflow_dispatch"]["inputs"]["dry_run"]["default"], True)

    def test_it_is_off_until_the_variable_is_set(self):
        self.assertIn("vars.LINKEDIN_IDEAS_ENABLED == 'true'", self.decide["if"])
        self.assertIn("workflow_dispatch", self.decide["if"])

    def test_the_wake_ups_never_see_the_secrets(self):
        self.assertNotIn("environment", self.decide)
        self.assertNotIn("secrets.", json.dumps(self.decide))

    def test_only_the_posting_job_has_the_environment_and_the_secrets(self):
        self.assertEqual(self.post["environment"], "linkedin-ideas")
        self.assertEqual(self.post["needs"], "decide")
        self.assertIn("needs.decide.outputs.due == 'true'", self.post["if"])
        self.assertEqual(self.TEXT.count("secrets.LINKEDIN_ACCESS_TOKEN"), 1)
        self.assertEqual(self.TEXT.count("secrets.LINKEDIN_AUTHOR_URN"), 1)
        for s in self.post["steps"]:
            self.assertNotIn("secrets.", json.dumps(s.get("run", "")), s.get("name"))
        self.assertIn("secrets.LINKEDIN_ACCESS_TOKEN", json.dumps(self.step(self.post, "Post to LinkedIn")["env"]))

    def test_it_never_uses_the_pages_or_the_release_environments(self):
        self.assertNotIn("LINKEDIN_PAGE", self.TEXT)
        self.assertNotIn("environment: linkedin\n", self.TEXT)

    def test_least_privilege(self):
        self.assertEqual(self.wf["permissions"], {"contents": "read", "issues": "write"})

    def test_the_wake_up_job_checks_out_only_what_it_needs(self):
        # #773: the 15-minute wake-ups need the script and the bank of posts, nothing else.
        uses = [s.get("uses", "") for s in self.decide["steps"]]
        self.assertFalse(any(u.startswith("actions/setup-python") for u in uses), uses)
        checkout = next(s for s in self.decide["steps"] if s.get("uses", "").startswith("actions/checkout"))
        files = set(checkout["with"]["sparse-checkout"].split())
        self.assertEqual(files, {"tools/linkedin_ideas.py", "docs/linkedin-page-posts.md"})
        self.assertIs(checkout["with"]["sparse-checkout-cone-mode"], False)
        self.assertIn("python3 tools/linkedin_ideas.py decide", self.step(self.decide, "Is a post due?")["run"])

    def test_the_deciding_script_needs_only_the_standard_library(self):
        import ast
        tree = ast.parse((REPO_ROOT / "tools" / "linkedin_ideas.py").read_text(encoding="utf-8"))
        mods = {a.name.split(".")[0] for n in ast.walk(tree) if isinstance(n, ast.Import) for a in n.names}
        mods |= {n.module.split(".")[0] for n in ast.walk(tree) if isinstance(n, ast.ImportFrom) and n.module}
        self.assertLessEqual(mods, set(sys.stdlib_module_names), mods - set(sys.stdlib_module_names))

    def test_one_run_at_a_time(self):
        self.assertEqual(self.wf["concurrency"]["group"], "linkedin-ideas")
        self.assertIs(self.wf["concurrency"]["cancel-in-progress"], False)

    def test_a_scheduled_run_posts_for_real_and_a_manual_one_forces_the_next_post(self):
        run = self.step(self.decide, "Is a post due?")["run"]
        self.assertIn('[ "$EVENT" = "workflow_dispatch" ]', run)
        self.assertIn("--force", run)
        post = self.step(self.post, "Post to LinkedIn")
        self.assertIn("inputs.dry_run", post["env"]["DRY_RUN"])
        self.assertIn("--dry-run", post["run"])

    def test_only_trusted_authors_count_in_the_log(self):
        run = self.step(self.decide, "Is a post due?")["run"]
        self.assertIn("--trusted", run)
        self.assertIn("github-actions", run)

    def test_a_dry_run_writes_nothing_to_the_log_and_a_failed_dry_run_uses_no_day(self):
        self.assertIn("steps.post.outputs.link != ''", self.step(self.post, "Log the post")["if"])
        fail = self.step(self.post, "Log the failure")["if"]
        self.assertIn("failure()", fail)
        self.assertIn("inputs.dry_run != true", fail)

    def test_the_log_issue_is_created_once_and_never_closed(self):
        self.assertIn("gh issue create", self.TEXT)
        self.assertNotIn("gh issue close", self.TEXT)
        self.assertIn("--state all --label linkedin-ideas", self.TEXT)

    def test_the_tool_it_calls_exists_and_posts_with_the_profile_poster(self):
        self.assertTrue((REPO_ROOT / "tools" / "linkedin_ideas.py").exists())
        self.assertIn("python tools/linkedin_post.py post --text-file post.txt", self.TEXT)
        self.assertNotIn("--page", self.TEXT)

    def test_actions_are_on_current_node_versions(self):
        for job in (self.decide, self.post):
            for s in job["steps"]:
                uses = s.get("uses", "")
                if uses.startswith(("actions/checkout", "actions/setup-python")):
                    # Pinned by commit with a "# vX.Y.Z" comment (roadmap #773); YAML drops the comment.
                    self.assertRegex(self.TEXT, re.escape(uses) + r"\s+#\s+v[7-9]\.", uses)

    def test_the_workflow_text_matches_the_marker_the_tool_documents(self):
        doc = li.__doc__
        self.assertIn("*Check before posting", doc)
        self.assertIn("*Hold", doc)
        self.assertTrue(re.search(r"Posted idea post", self.TEXT))


# A count of what the Atlas holds, in a sentence that names the Atlas. The owner wants facts and insights
# about the data world in the scheduled posts, not the Atlas's own figures (2026-12-25).
ATLAS_COUNT = re.compile(r"\b\d[\d,.]*\s+(?:[\w\"'-]+\s+){0,3}?"
                         r"(?:entities|connections|relationships|edges|wikilinks|associations|country scopes)\b")


def atlas_counts(text):
    sentences = re.split(r"(?<=[.!?:])\s+|\n+", re.sub(r"https?://\S+", "", text))
    return [s for s in sentences if re.search(r"\bAtlas\b", s) and ATLAS_COUNT.search(s)]


class TestNoRawFiguresInTheRotation(unittest.TestCase):
    def test_no_post_in_the_rotation_quotes_the_atlas_counts(self):
        found = {i.number: atlas_counts(i.text) for i in li.parse_bank(li.BANK.read_text(encoding="utf-8")) if not i.hold}
        self.assertEqual({n: s for n, s in found.items() if s}, {})

    def test_the_check_tells_atlas_counts_from_facts_about_the_world(self):
        self.assertTrue(atlas_counts("The Data Initiatives Atlas has 17,518 connections."))
        self.assertTrue(atlas_counts('The Atlas has 22 "amends" relationships.'))
        self.assertFalse(atlas_counts("Germany went from 4,500 supervised entities to 29,500."))
        self.assertFalse(atlas_counts("The Atlas links the Convention to the 18 States that ratified it."))


if __name__ == "__main__":
    unittest.main(verbosity=1)
