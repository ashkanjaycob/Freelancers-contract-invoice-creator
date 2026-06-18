module.exports = {
  launch: jest.fn().mockResolvedValue({
    newPage: jest.fn().mockResolvedValue({
      setContent: jest.fn().mockResolvedValue(true),
      pdf: jest.fn().mockResolvedValue(Buffer.from([1, 2, 3])),
    }),
    close: jest.fn().mockResolvedValue(true),
  }),
};
