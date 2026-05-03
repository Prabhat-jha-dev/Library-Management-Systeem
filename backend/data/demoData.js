const now = () => new Date().toISOString();

const makeId = (prefix) => `${prefix}-${Math.random().toString(36).slice(2, 10)}`;

const ids = {
  admin: "usr-admin-0001",
  member: "usr-member-0001",
  category1: "cat-0001",
  category2: "cat-0002",
  category3: "cat-0003",
  book1: "book-0001",
  book2: "book-0002",
  book3: "book-0003",
  book4: "book-0004",
  book5: "book-0005",
  book6: "book-0006",
  book7: "book-0007",
  book8: "book-0008",
  book9: "book-0009",
  book10: "book-0010",
  book11: "book-0011",
  book12: "book-0012",
  book13: "book-0013",
  book14: "book-0014",
  book15: "book-0015",
  book16: "book-0016",
  book17: "book-0017",
  book18: "book-0018",
  book19: "book-0019",
  book20: "book-0020",
  tx1: "txn-0001",
};

export const demoCredentials = {
  admin: { employeeId: "ADM001", password: "admin123" },
  member: { admissionId: "STD001", password: "member123" },
};

export const demoState = {
  users: [
    {
      _id: ids.admin,
      userType: "Staff",
      userFullName: "Alex Librarian",
      employeeId: demoCredentials.admin.employeeId,
      admissionId: "",
      age: 32,
      dob: "08/12/1993",
      gender: "Male",
      address: "12 Central Ave",
      mobileNumber: 9876500001,
      email: "admin@library.demo",
      password: demoCredentials.admin.password,
      points: 980,
      activeTransactions: [],
      prevTransactions: [],
      isAdmin: true,
      createdAt: now(),
      updatedAt: now(),
    },
    {
      _id: ids.member,
      userType: "Student",
      userFullName: "Sam Reader",
      admissionId: demoCredentials.member.admissionId,
      employeeId: "",
      age: 21,
      dob: "04/16/2004",
      gender: "Female",
      address: "44 Knowledge Street",
      mobileNumber: 9876500002,
      email: "sam.reader@library.demo",
      password: demoCredentials.member.password,
      points: 120,
      activeTransactions: [ids.tx1],
      prevTransactions: [],
      isAdmin: false,
      createdAt: now(),
      updatedAt: now(),
    },
  ],
  categories: [
    {
      _id: ids.category1,
      categoryName: "Fiction",
      books: [ids.book2, ids.book3, ids.book4, ids.book5, ids.book6, ids.book16, ids.book17, ids.book18],
      createdAt: now(),
      updatedAt: now(),
    },
    {
      _id: ids.category2,
      categoryName: "Self Help",
      books: [ids.book1, ids.book7, ids.book8, ids.book9, ids.book10, ids.book11, ids.book12, ids.book13, ids.book19, ids.book20],
      createdAt: now(),
      updatedAt: now(),
    },
    {
      _id: ids.category3,
      categoryName: "Technology",
      books: [ids.book14, ids.book15],
      createdAt: now(),
      updatedAt: now(),
    },
  ],
  books: [
    {
      _id: ids.book1,
      bookName: "Atomic Habits",
      alternateTitle: "",
      author: "James Clear",
      language: "English",
      publisher: "Avery",
      bookCountAvailable: 3,
      bookStatus: "Available",
      categories: [ids.category2],
      coverImage: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
      transactions: [ids.tx1],
      createdAt: now(),
      updatedAt: now(),
    },
    {
      _id: ids.book2,
      bookName: "The Alchemist",
      alternateTitle: "",
      author: "Paulo Coelho",
      language: "English",
      publisher: "HarperOne",
      bookCountAvailable: 5,
      bookStatus: "Available",
      categories: [ids.category1],
      coverImage: "https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg",
      transactions: [],
      createdAt: now(),
      updatedAt: now(),
    },
    {
      _id: ids.book3,
      bookName: "1984",
      alternateTitle: "",
      author: "George Orwell",
      language: "English",
      publisher: "Signet Classics",
      bookCountAvailable: 6,
      bookStatus: "Available",
      categories: [ids.category1],
      coverImage: "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg",
      transactions: [],
      createdAt: now(),
      updatedAt: now(),
    },
    {
      _id: ids.book4,
      bookName: "To Kill a Mockingbird",
      alternateTitle: "",
      author: "Harper Lee",
      language: "English",
      publisher: "Harper Perennial",
      bookCountAvailable: 4,
      bookStatus: "Available",
      categories: [ids.category1],
      coverImage: "https://covers.openlibrary.org/b/isbn/9780061120084-L.jpg",
      transactions: [],
      createdAt: now(),
      updatedAt: now(),
    },
    {
      _id: ids.book5,
      bookName: "Pride and Prejudice",
      alternateTitle: "",
      author: "Jane Austen",
      language: "English",
      publisher: "Penguin Classics",
      bookCountAvailable: 5,
      bookStatus: "Available",
      categories: [ids.category1],
      coverImage: "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
      transactions: [],
      createdAt: now(),
      updatedAt: now(),
    },
    {
      _id: ids.book6,
      bookName: "The Great Gatsby",
      alternateTitle: "",
      author: "F. Scott Fitzgerald",
      language: "English",
      publisher: "Scribner",
      bookCountAvailable: 4,
      bookStatus: "Available",
      categories: [ids.category1],
      coverImage: "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg",
      transactions: [],
      createdAt: now(),
      updatedAt: now(),
    },
    {
      _id: ids.book7,
      bookName: "Sapiens",
      alternateTitle: "A Brief History of Humankind",
      author: "Yuval Noah Harari",
      language: "English",
      publisher: "Harper",
      bookCountAvailable: 6,
      bookStatus: "Available",
      categories: [ids.category2],
      coverImage: "https://covers.openlibrary.org/b/isbn/9780062316110-L.jpg",
      transactions: [],
      createdAt: now(),
      updatedAt: now(),
    },
    {
      _id: ids.book8,
      bookName: "Ikigai",
      alternateTitle: "",
      author: "Hector Garcia and Francesc Miralles",
      language: "English",
      publisher: "Penguin Life",
      bookCountAvailable: 7,
      bookStatus: "Available",
      categories: [ids.category2],
      coverImage: "https://covers.openlibrary.org/b/isbn/9780143130727-L.jpg",
      transactions: [],
      createdAt: now(),
      updatedAt: now(),
    },
    {
      _id: ids.book9,
      bookName: "Rich Dad Poor Dad",
      alternateTitle: "",
      author: "Robert T. Kiyosaki",
      language: "English",
      publisher: "Plata Publishing",
      bookCountAvailable: 6,
      bookStatus: "Available",
      categories: [ids.category2],
      coverImage: "https://covers.openlibrary.org/b/isbn/9781612681139-L.jpg",
      transactions: [],
      createdAt: now(),
      updatedAt: now(),
    },
    {
      _id: ids.book10,
      bookName: "Deep Work",
      alternateTitle: "",
      author: "Cal Newport",
      language: "English",
      publisher: "Grand Central Publishing",
      bookCountAvailable: 5,
      bookStatus: "Available",
      categories: [ids.category2],
      coverImage: "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg",
      transactions: [],
      createdAt: now(),
      updatedAt: now(),
    },
    {
      _id: ids.book11,
      bookName: "The Psychology of Money",
      alternateTitle: "",
      author: "Morgan Housel",
      language: "English",
      publisher: "Harriman House",
      bookCountAvailable: 9,
      bookStatus: "Available",
      categories: [ids.category2],
      coverImage: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg",
      transactions: [],
      createdAt: now(),
      updatedAt: now(),
    },
    {
      _id: ids.book12,
      bookName: "Thinking, Fast and Slow",
      alternateTitle: "",
      author: "Daniel Kahneman",
      language: "English",
      publisher: "Farrar, Straus and Giroux",
      bookCountAvailable: 5,
      bookStatus: "Available",
      categories: [ids.category2],
      coverImage: "https://covers.openlibrary.org/b/isbn/9780374533557-L.jpg",
      transactions: [],
      createdAt: now(),
      updatedAt: now(),
    },
    {
      _id: ids.book13,
      bookName: "The Power of Habit",
      alternateTitle: "",
      author: "Charles Duhigg",
      language: "English",
      publisher: "Random House",
      bookCountAvailable: 6,
      bookStatus: "Available",
      categories: [ids.category2],
      coverImage: "https://covers.openlibrary.org/b/isbn/9780812981605-L.jpg",
      transactions: [],
      createdAt: now(),
      updatedAt: now(),
    },
    {
      _id: ids.book14,
      bookName: "Clean Code",
      alternateTitle: "",
      author: "Robert C. Martin",
      language: "English",
      publisher: "Prentice Hall",
      bookCountAvailable: 4,
      bookStatus: "Available",
      categories: [ids.category3],
      coverImage: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg",
      transactions: [],
      createdAt: now(),
      updatedAt: now(),
    },
    {
      _id: ids.book15,
      bookName: "The Pragmatic Programmer",
      alternateTitle: "",
      author: "Andrew Hunt and David Thomas",
      language: "English",
      publisher: "Addison-Wesley",
      bookCountAvailable: 4,
      bookStatus: "Available",
      categories: [ids.category3],
      coverImage: "https://covers.openlibrary.org/b/isbn/9780135957059-L.jpg",
      transactions: [],
      createdAt: now(),
      updatedAt: now(),
    },
    {
      _id: ids.book16,
      bookName: "The Hobbit",
      alternateTitle: "",
      author: "J.R.R. Tolkien",
      language: "English",
      publisher: "Mariner Books",
      bookCountAvailable: 7,
      bookStatus: "Available",
      categories: [ids.category1],
      coverImage: "https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg",
      transactions: [],
      createdAt: now(),
      updatedAt: now(),
    },
    {
      _id: ids.book17,
      bookName: "Harry Potter and the Sorcerer's Stone",
      alternateTitle: "",
      author: "J.K. Rowling",
      language: "English",
      publisher: "Scholastic",
      bookCountAvailable: 8,
      bookStatus: "Available",
      categories: [ids.category1],
      coverImage: "https://covers.openlibrary.org/b/isbn/9780590353427-L.jpg",
      transactions: [],
      createdAt: now(),
      updatedAt: now(),
    },
    {
      _id: ids.book18,
      bookName: "The Catcher in the Rye",
      alternateTitle: "",
      author: "J.D. Salinger",
      language: "English",
      publisher: "Little, Brown and Company",
      bookCountAvailable: 4,
      bookStatus: "Available",
      categories: [ids.category1],
      coverImage: "https://covers.openlibrary.org/b/isbn/9780316769488-L.jpg",
      transactions: [],
      createdAt: now(),
      updatedAt: now(),
    },
    {
      _id: ids.book19,
      bookName: "The Subtle Art of Not Giving a F*ck",
      alternateTitle: "",
      author: "Mark Manson",
      language: "English",
      publisher: "HarperOne",
      bookCountAvailable: 5,
      bookStatus: "Available",
      categories: [ids.category2],
      coverImage: "https://covers.openlibrary.org/b/isbn/9780062457714-L.jpg",
      transactions: [],
      createdAt: now(),
      updatedAt: now(),
    },
    {
      _id: ids.book20,
      bookName: "Wings of Fire",
      alternateTitle: "",
      author: "A.P.J. Abdul Kalam",
      language: "English",
      publisher: "Universities Press",
      bookCountAvailable: 7,
      bookStatus: "Available",
      categories: [ids.category2],
      coverImage: "https://covers.openlibrary.org/b/isbn/9788173711466-L.jpg",
      transactions: [],
      createdAt: now(),
      updatedAt: now(),
    },
  ],
  transactions: [
    {
      _id: ids.tx1,
      bookId: ids.book1,
      borrowerId: ids.member,
      bookName: "Atomic Habits",
      borrowerName: "Sam Reader",
      transactionType: "Issued",
      fromDate: "04/08/2026",
      toDate: "04/15/2026",
      returnDate: "",
      transactionStatus: "Active",
      createdAt: now(),
      updatedAt: now(),
    },
  ],
};

const withoutPassword = (user) => {
  const { password, ...safeUser } = user;
  return safeUser;
};

const populateUserTransactions = (user) => {
  const activeTransactions = (user.activeTransactions || [])
    .map((id) => demoState.transactions.find((tx) => tx._id === id))
    .filter(Boolean);
  const prevTransactions = (user.prevTransactions || [])
    .map((id) => demoState.transactions.find((tx) => tx._id === id))
    .filter(Boolean);
  return {
    ...withoutPassword(user),
    activeTransactions,
    prevTransactions,
  };
};

export const listDemoMembers = () => demoState.users.map((user) => populateUserTransactions(user));

export const getDemoMemberById = (id) => {
  const user = demoState.users.find((item) => item._id === id);
  return user ? populateUserTransactions(user) : null;
};

export const findDemoUserForSignin = ({ admissionId, employeeId, password }) => {
  const user = admissionId
    ? demoState.users.find((item) => item.admissionId === admissionId)
    : demoState.users.find((item) => item.employeeId === employeeId);

  if (!user || user.password !== password) {
    return null;
  }

  return populateUserTransactions(user);
};

export const addDemoMember = (payload) => {
  const newUser = {
    _id: makeId("usr"),
    userType: payload.userType,
    userFullName: payload.userFullName,
    admissionId: payload.admissionId || "",
    employeeId: payload.employeeId || "",
    age: payload.age,
    dob: payload.dob,
    gender: payload.gender,
    address: payload.address,
    mobileNumber: payload.mobileNumber,
    email: payload.email,
    password: payload.password,
    points: 0,
    activeTransactions: [],
    prevTransactions: [],
    isAdmin: payload.isAdmin || false,
    createdAt: now(),
    updatedAt: now(),
  };
  demoState.users.unshift(newUser);
  return withoutPassword(newUser);
};

export const updateDemoUser = (id, payload) => {
  const user = demoState.users.find((item) => item._id === id);
  if (!user) {
    return null;
  }
  Object.assign(user, payload, { updatedAt: now() });
  return populateUserTransactions(user);
};

export const moveDemoTransactionToActive = (transactionId, userId) => {
  const user = demoState.users.find((item) => item._id === userId);
  if (!user) {
    return false;
  }
  if (!user.activeTransactions.includes(transactionId)) {
    user.activeTransactions.push(transactionId);
  }
  user.prevTransactions = user.prevTransactions.filter((id) => id !== transactionId);
  user.updatedAt = now();
  return true;
};

export const moveDemoTransactionToPrev = (transactionId, userId) => {
  const user = demoState.users.find((item) => item._id === userId);
  if (!user) {
    return false;
  }
  user.activeTransactions = user.activeTransactions.filter((id) => id !== transactionId);
  if (!user.prevTransactions.includes(transactionId)) {
    user.prevTransactions.push(transactionId);
  }
  user.updatedAt = now();
  return true;
};

export const listDemoBooks = () => [...demoState.books].sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));

export const getDemoBookById = (id) => demoState.books.find((book) => book._id === id) || null;

export const getDemoBooksByCategory = (categoryName) => {
  const category = demoState.categories.find((item) => item.categoryName === categoryName);
  if (!category) {
    return null;
  }
  return {
    ...category,
    books: demoState.books.filter((book) => (book.categories || []).includes(category._id)),
  };
};

export const addDemoBook = (payload) => {
  const newBook = {
    _id: makeId("book"),
    bookName: payload.bookName,
    alternateTitle: payload.alternateTitle || "",
    author: payload.author,
    bookCountAvailable: Number(payload.bookCountAvailable) || 0,
    language: payload.language || "",
    publisher: payload.publisher || "",
    bookStatus: payload.bookStatus || "Available",
    coverImage: payload.coverImage || "",
    categories: payload.categories || [],
    transactions: [],
    createdAt: now(),
    updatedAt: now(),
  };
  demoState.books.unshift(newBook);
  demoState.categories.forEach((category) => {
    if (newBook.categories.includes(category._id) && !category.books.includes(newBook._id)) {
      category.books.push(newBook._id);
      category.updatedAt = now();
    }
  });
  return newBook;
};

export const updateDemoBook = (id, payload) => {
  const book = demoState.books.find((item) => item._id === id);
  if (!book) {
    return null;
  }
  Object.assign(book, payload, {
    bookCountAvailable:
      payload.bookCountAvailable !== undefined
        ? Number(payload.bookCountAvailable)
        : book.bookCountAvailable,
    updatedAt: now(),
  });
  return book;
};

export const removeDemoBook = (id) => {
  const index = demoState.books.findIndex((item) => item._id === id);
  if (index === -1) {
    return false;
  }
  demoState.books.splice(index, 1);
  demoState.categories.forEach((category) => {
    category.books = category.books.filter((bookId) => bookId !== id);
  });
  return true;
};

export const listDemoTransactions = () => [...demoState.transactions].sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));

export const getDemoTransactionById = (id) => demoState.transactions.find((tx) => tx._id === id) || null;

export const addDemoTransaction = (payload) => {
  const transaction = {
    _id: makeId("txn"),
    bookId: payload.bookId,
    borrowerId: payload.borrowerId,
    bookName: payload.bookName,
    borrowerName: payload.borrowerName,
    transactionType: payload.transactionType,
    fromDate: payload.fromDate,
    toDate: payload.toDate,
    returnDate: "",
    transactionStatus: "Active",
    createdAt: now(),
    updatedAt: now(),
  };
  demoState.transactions.unshift(transaction);

  const book = demoState.books.find((item) => item._id === payload.bookId);
  if (book && !book.transactions.includes(transaction._id)) {
    book.transactions.push(transaction._id);
    book.updatedAt = now();
  }

  return transaction;
};

export const updateDemoTransaction = (id, payload) => {
  const tx = demoState.transactions.find((item) => item._id === id);
  if (!tx) {
    return null;
  }
  Object.assign(tx, payload, { updatedAt: now() });
  return tx;
};

export const removeDemoTransaction = (id) => {
  const index = demoState.transactions.findIndex((item) => item._id === id);
  if (index === -1) {
    return false;
  }
  const [transaction] = demoState.transactions.splice(index, 1);
  demoState.books.forEach((book) => {
    book.transactions = (book.transactions || []).filter((txId) => txId !== id);
  });
  demoState.users.forEach((user) => {
    user.activeTransactions = (user.activeTransactions || []).filter((txId) => txId !== id);
    user.prevTransactions = (user.prevTransactions || []).filter((txId) => txId !== id);
  });
  return transaction;
};

export const listDemoCategories = () => [...demoState.categories];

export const addDemoCategory = (name) => {
  const newCategory = {
    _id: makeId("cat"),
    categoryName: name,
    books: [],
    createdAt: now(),
    updatedAt: now(),
  };
  demoState.categories.push(newCategory);
  return newCategory;
};
