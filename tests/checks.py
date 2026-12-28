"""Negative tests for the puzzle audits. Run python3 tests/checks.py."""
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import challenges as single
import daily_bank as daily


class PuzzleChecks(unittest.TestCase):
    def test_wrong_face(self):
        bank = single.read_bank('bank')
        bank[0][1] = ['R']
        with self.assertRaisesRegex(ValueError, 'route misses'):
            single.audit(bank)

    def test_redundant_moves(self):
        bank = single.read_bank('bank')
        bank[0][1][:0] = ['R', "R'"]
        with self.assertRaisesRegex(ValueError, 'minimum 1'):
            single.audit(bank)

    def test_record_ids(self):
        bank = single.read_bank('bank')
        bank[0], bank[1] = bank[1], bank[0]
        with self.assertRaisesRegex(ValueError, 'IDs changed'):
            single.audit(bank)

    def test_free_rotation(self):
        self.assertEqual(single.score(['L', 'z'], 'test'), 1)
        self.assertEqual(single.replay(['L', 'z']), 'WWWGGGGGG')
        self.assertEqual(single.replay(['L', "z'"]), 'GGGGGGWWW')

    def test_invalid_daily_move(self):
        with self.assertRaisesRegex(ValueError, 'invalid code'):
            daily.audit(['V']*5, {})

    def test_alternate_orientation_shorter(self):
        # Synthetic table isolates the four-view minimum calculation.
        views = list(single.rotations(single.replay(['R', 'U'])))
        table = {daily.index(f): 2 for f in views}
        table[daily.index(views[2])] = 1
        with self.assertRaisesRegex(ValueError, '2 moves, minimum 1'):
            daily.audit(['AG']*5, table)


if __name__ == '__main__':
    unittest.main()
