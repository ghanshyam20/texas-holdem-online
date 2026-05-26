const mockDataStore = require('../utils/mockData');
const { asyncHandler, NotFoundError } = require('../utils/errors');
const { sendSuccess } = require('../utils/response');
const { HTTP_STATUS, ERROR_MESSAGES } = require('../utils/constants');

/**
 * @route   GET api/ledger
 * @desc    Get player transaction ledger
 * @access  Private
 */
exports.getPlayerLedger = asyncHandler(async (req, res) => {
  const user = mockDataStore.users.findById(1);

  if (!user) {
    throw new NotFoundError(ERROR_MESSAGES.USER_NOT_FOUND);
  }

  const ledger = [
    {
      id: 1,
      type: 'BUY_IN',
      amount: 30000,
      balance: 30000,
      timestamp: '2026-05-26T10:00:00Z',
    },
    {
      id: 2,
      type: 'CALL',
      amount: -2500,
      balance: 27500,
      timestamp: '2026-05-26T10:05:00Z',
    },
    {
      id: 3,
      type: 'WIN_POT',
      amount: 12000,
      balance: 39500,
      timestamp: '2026-05-26T10:10:00Z',
    },
    {
      id: 4,
      type: 'RAISE',
      amount: -5000,
      balance: 34500,
      timestamp: '2026-05-26T10:15:00Z',
    },
  ];

  return sendSuccess(
    res,
    ledger,
    'Player ledger fetched successfully',
    HTTP_STATUS.OK
  );
});