import React, { useCallback, useContext, useEffect, useState } from 'react'
import "../AdminDashboard.css"
import axios from "axios"
import { AuthContext } from '../../../../Context/AuthContext'
import { Dropdown } from 'semantic-ui-react'
import { API_URL } from '../../../../apiBase'

const normalize = (value) => (value || "").trim().toLowerCase()

const categoryKeywordMap = {
    technology: ["code", "coding", "software", "program", "developer", "computer", "algorithm", "tech", "data", "ai", "machine learning"],
    fiction: ["novel", "story", "fantasy", "magic", "mystery", "thriller", "romance", "fiction"],
    "self help": ["habit", "mindset", "productivity", "focus", "finance", "money", "success", "growth", "self", "motivation"],
}

function AddBook() {
    const [isLoading, setIsLoading] = useState(false)
    const { user } = useContext(AuthContext)

    const [bookName, setBookName] = useState("")
    const [author, setAuthor] = useState("")
    const [bookCountAvailable, setBookCountAvailable] = useState(null)
    const [language, setLanguage] = useState("")
    const [publisher, setPublisher] = useState("")
    const [coverImage, setCoverImage] = useState("")

    const [allCategories, setAllCategories] = useState([])
    const [selectedCategories, setSelectedCategories] = useState([])
    const [categorySelectionMode, setCategorySelectionMode] = useState("auto")

    const [recentAddedBooks, setRecentAddedBooks] = useState([])
    const [allCatalogBooks, setAllCatalogBooks] = useState([])
    const [adjustingBookId, setAdjustingBookId] = useState("")

    const [searchQuery, setSearchQuery] = useState("")
    const [searchLoading, setSearchLoading] = useState(false)
    const [searchResults, setSearchResults] = useState([])
    const [selectedSearchId, setSelectedSearchId] = useState("")

    const isDuplicateInCatalog = (title, authorName) => {
        return allCatalogBooks.some((book) => (
            normalize(book.bookName) === normalize(title) &&
            normalize(book.author) === normalize(authorName)
        ))
    }

    const inferCategoryIds = useCallback((text, categories) => {
        const searchable = normalize(text)
        if (!searchable || !categories?.length) {
            return []
        }

        return categories
            .filter((category) => {
                const name = normalize(category.text)
                if (!name) {
                    return false
                }
                if (searchable.includes(name)) {
                    return true
                }
                const keywords = categoryKeywordMap[name] || []
                return keywords.some((keyword) => searchable.includes(keyword))
            })
            .map((category) => category.value)
            }, [])

    useEffect(() => {
        const getAllCategories = async () => {
            try {
                const response = await axios.get(API_URL + "api/categories/allcategories")
                const allCategoriesData = (response.data || []).map((category) => ({
                    value: `${category._id}`,
                    text: `${category.categoryName}`,
                }))
                setAllCategories(allCategoriesData)
            }
            catch (err) {
                console.log(err)
            }
        }
        getAllCategories()
    }, [])

    useEffect(() => {
        const getAllBooks = async () => {
            const response = await axios.get(API_URL + "api/books/allbooks")
            setAllCatalogBooks(response.data || [])
            setRecentAddedBooks((response.data || []).slice(0, 5))
        }
        getAllBooks()
    }, [])

    useEffect(() => {
        if (categorySelectionMode !== "auto") {
            return
        }

        const inferred = inferCategoryIds(`${bookName} ${author} ${publisher}`, allCategories)
        setSelectedCategories(inferred)
    }, [bookName, author, publisher, allCategories, categorySelectionMode, inferCategoryIds])

    const addBook = async (e) => {
        e.preventDefault()
        setIsLoading(true)

        if (isDuplicateInCatalog(bookName, author)) {
            alert("This book already exists in the catalog")
            setIsLoading(false)
            return
        }

        const bookData = {
            bookName,
            author,
            bookCountAvailable: Number(bookCountAvailable),
            language,
            publisher,
            coverImage,
            categories: selectedCategories,
            bookStatus: "Available",
            isAdmin: user.isAdmin,
        }

        try {
            const response = await axios.post(API_URL + "api/books/addbook", bookData)
            setRecentAddedBooks((prev) => [response.data, ...prev].slice(0, 5))
            setAllCatalogBooks((prev) => [response.data, ...prev])

            setBookName("")
            setAuthor("")
            setBookCountAvailable(null)
            setLanguage("")
            setPublisher("")
            setCoverImage("")
            setSelectedCategories([])
            setCategorySelectionMode("auto")
            setSelectedSearchId("")
            alert("Book Added Successfully 🎉")
        }
        catch (err) {
            alert(err?.response?.data || "Unable to add book")
        }
        setIsLoading(false)
    }

    const searchInternetBooks = async (e) => {
        e.preventDefault()
        if (!searchQuery.trim()) {
            setSearchResults([])
            return
        }

        try {
            setSearchLoading(true)
            const response = await axios.get("https://openlibrary.org/search.json", {
                params: { title: searchQuery.trim(), limit: 10 },
            })

            const results = (response.data?.docs || [])
                .filter((item) => item?.title)
                .map((item, idx) => ({
                    id: `${item.key || item.cover_i || item.title}-${idx}`,
                    title: item.title,
                    author: item.author_name?.[0] || "Unknown",
                    publisher: item.publisher?.[0] || "",
                    year: item.first_publish_year || "",
                    coverImage: item.cover_i ? `https://covers.openlibrary.org/b/id/${item.cover_i}-L.jpg` : "",
                    language: item.language?.[0] || "",
                }))

            setSearchResults(results)
        }
        catch {
            setSearchResults([])
            alert("Unable to fetch book details from internet right now")
        }
        finally {
            setSearchLoading(false)
        }
    }

    const selectSearchResult = (result) => {
        setSelectedSearchId(result.id)
        setBookName(result.title)
        setAuthor(result.author)
        setPublisher(result.publisher)
        setLanguage(result.language)
        setCoverImage(result.coverImage)
        setCategorySelectionMode("auto")
        if (!bookCountAvailable) {
            setBookCountAvailable(1)
        }
    }

    const increaseAvailability = async (book) => {
        try {
            setAdjustingBookId(book._id)
            await axios.put(API_URL + "api/books/updatebook/" + book._id, {
                isAdmin: user.isAdmin,
                bookCountAvailable: Number(book.bookCountAvailable || 0) + 1,
            })

            setRecentAddedBooks((prev) =>
                prev.map((item) =>
                    item._id === book._id
                        ? { ...item, bookCountAvailable: Number(item.bookCountAvailable || 0) + 1 }
                        : item
                )
            )
            setAllCatalogBooks((prev) =>
                prev.map((item) =>
                    item._id === book._id
                        ? { ...item, bookCountAvailable: Number(item.bookCountAvailable || 0) + 1 }
                        : item
                )
            )
        }
        catch (err) {
            alert(err?.response?.data || "Unable to increase availability")
        }
        finally {
            setAdjustingBookId("")
        }
    }

    return (
        <div>
            <p className="dashboard-option-title">Add a Book</p>
            <div className="dashboard-title-line"></div>

            <form className='addbook-form internet-search-form' onSubmit={searchInternetBooks}>
                <label className="addbook-form-label" htmlFor="internetSearch">Search Book From Internet</label><br />
                <div className='internet-search-row'>
                    <input
                        className="addbook-form-input"
                        id="internetSearch"
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Type book title and click Search"
                    />
                    <button type='submit' className='btn-ui internet-search-btn' disabled={searchLoading}>
                        {searchLoading ? "Searching..." : "Search"}
                    </button>
                </div>

                {searchResults.length > 0 && (
                    <div className='internet-search-results'>
                        {searchResults.map((result) => {
                            const duplicate = isDuplicateInCatalog(result.title, result.author)
                            return (
                                <div key={result.id} className={`internet-book-item ${selectedSearchId === result.id ? 'selected' : ''}`}>
                                    <img
                                        src={result.coverImage || "/assets/images/BIN.jpg"}
                                        alt={result.title}
                                        onError={(e) => {
                                            e.currentTarget.src = "/assets/images/BIN.jpg"
                                        }}
                                    />
                                    <div className='internet-book-meta'>
                                        <p className='internet-book-title'>{result.title}</p>
                                        <p>{result.author}{result.year ? ` • ${result.year}` : ''}</p>
                                        {duplicate && <p className='duplicate-book-tag'>Already in catalog</p>}
                                    </div>
                                    <button
                                        type='button'
                                        className='btn-ui member-action-btn'
                                        disabled={duplicate}
                                        onClick={() => selectSearchResult(result)}
                                    >
                                        {duplicate ? 'Added' : 'Use'}
                                    </button>
                                </div>
                            )
                        })}
                    </div>
                )}
            </form>

            <form className='addbook-form' onSubmit={addBook}>
                <label className="addbook-form-label" htmlFor="bookName">Book Name<span className="required-field">*</span></label><br />
                <input className="addbook-form-input" type="text" name="bookName" value={bookName} onChange={(e) => setBookName(e.target.value)} required /><br />

                <label className="addbook-form-label" htmlFor="author">Author Name<span className="required-field">*</span></label><br />
                <input className="addbook-form-input" type="text" name="author" value={author} onChange={(e) => setAuthor(e.target.value)} required /><br />

                <label className="addbook-form-label" htmlFor="language">Language</label><br />
                <input className="addbook-form-input" type="text" name="language" value={language} onChange={(e) => setLanguage(e.target.value)} /><br />

                <label className="addbook-form-label" htmlFor="publisher">Publisher</label><br />
                <input className="addbook-form-input" type="text" name="publisher" value={publisher} onChange={(e) => setPublisher(e.target.value)} /><br />

                <label className="addbook-form-label" htmlFor="coverImage">Cover Image URL</label><br />
                <input
                    className="addbook-form-input"
                    type="url"
                    name="coverImage"
                    value={coverImage}
                    placeholder="https://..."
                    onChange={(e) => setCoverImage(e.target.value)}
                /><br />

                <label className="addbook-form-label" htmlFor="copies">No.of Copies Available<span className="required-field">*</span></label><br />
                <input className="addbook-form-input" type="text" name="copies" value={bookCountAvailable} onChange={(e) => setBookCountAvailable(e.target.value)} required /><br />

                <label className="addbook-form-label" htmlFor="categories">Categories<span className="required-field">*</span></label><br />
                <div className="semanticdropdown">
                    <Dropdown
                        placeholder='Category'
                        fluid
                        multiple
                        search
                        selection
                        options={allCategories}
                        value={selectedCategories}
                        onChange={(event, value) => {
                            setCategorySelectionMode("manual")
                            setSelectedCategories(value.value)
                        }}
                    />
                </div>

                {categorySelectionMode === "auto" && selectedCategories.length > 0 && (
                    <p style={{ marginTop: "8px", color: "#3f5979", fontSize: "13px" }}>
                        Categories auto-filled from keywords. You can change manually.
                    </p>
                )}

                {categorySelectionMode === "manual" && (
                    <button
                        type='button'
                        className='btn-ui member-action-btn'
                        style={{ marginTop: "10px" }}
                        onClick={() => setCategorySelectionMode("auto")}
                    >
                        Use Auto Categories
                    </button>
                )}

                <input className="addbook-submit" type="submit" value="SUBMIT" disabled={isLoading} />
            </form>

            <div>
                <p className="dashboard-option-title">Recently Added Books</p>
                <div className="dashboard-title-line"></div>
                <table className='admindashboard-table'>
                    <tr>
                        <th>S.No</th>
                        <th>Book Name</th>
                        <th>Available</th>
                        <th>Added Date</th>
                        <th>Action</th>
                    </tr>
                    {recentAddedBooks.map((book, index) => (
                        <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{book.bookName}</td>
                            <td>{book.bookCountAvailable ?? 0}</td>
                            <td>{book.createdAt.substring(0, 10)}</td>
                            <td>
                                <button
                                    type='button'
                                    className='btn-ui member-action-btn'
                                    disabled={adjustingBookId === book._id}
                                    onClick={() => increaseAvailability(book)}
                                >
                                    {adjustingBookId === book._id ? "Updating..." : "+1 Copy"}
                                </button>
                            </td>
                        </tr>
                    ))}
                </table>
            </div>
        </div>
    )
}

export default AddBook