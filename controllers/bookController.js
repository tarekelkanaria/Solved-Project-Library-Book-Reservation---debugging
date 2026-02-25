const Book = require("../models/Book");

const reserveBooks = async (req, res) => {
  // add try catch to handle errors
  try {
    const { bookIds } = req.body;

    // assign to let instead of const because reservedCount will be reassign
    let reservedCount = 0;

    bookIds.forEach(async (id) => {
      await Book.findByIdAndUpdate(id, { isAvailable: false });
      reservedCount++;
    });

    res
      .status(200)
      .json({ msg: "Books reserved successfully", count: reservedCount });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "An error has occured" });
  }
};

const deleteBook = async (req, res) => {
  // add try catch to handle errors

  try {
    const { id } = req.params;

    // use Book.findByIdAndDelete instead of Book.findByIdAndRemove
    const deletedBook = await Book.findByIdAndDelete(id);

    if (!deletedBook) return res.status(404).json({ msg: "Book not found" });
    res.status(200).json({ msg: "Book deleted" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ msg: "An error has occured" });
  }
};

module.exports = { reserveBooks, deleteBook };
