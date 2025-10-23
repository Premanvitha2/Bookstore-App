// import axios from "axios";
// import React, { useEffect, useState } from "react";
// import SearchBar from "./SearchBar";  

// function BookList() {
//   const [books, setBooks] = useState([]);
//   const [filters, setFilters] = useState({ query: "", author: "", category: "", sort: "TitleUp", page: 1 });
//   const [totalPages, setTotalPages] = useState(1);


//   useEffect(() => {
//     const token = localStorage.getItem("token");
    

//     axios.get("http://localhost:5092/api/books", {
//       headers: {
//         Authorization: `Bearer ${token}`  // ✅ Attach JWT
//       },
//     })
//     .then((response) => {
//       setBooks(response.data.items || []);
//     })
//     .catch(error => {
//       console.error("Error fetching books:", error);
//     });
//   }, []);

//   return (
//     <div>
//       <h2>Book Catalog</h2>
//       {books.length === 0 ? (
//         <p>No books available.</p>
//       ):(
//         <ul>
//           {books.map((book) => (
//             <li key={book.id}>{book.title} </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// export default BookList;


// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import SearchBar from "./SearchBar";

// function BookList() {
//   const [books, setBooks] = useState([]);
//   const [filters, setFilters] = useState({ query: "", author: "", category: "", sort: "TitleUp", page: 1 });
//   const [totalPages, setTotalPages] = useState(1);

//   useEffect(() => {
//     fetchBooks();
//   }, [filters]);

//   const fetchBooks = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       const response = await axios.get("http://localhost:5092/api/book", {
//         headers: { Authorization: `Bearer ${token}` },
//         params: filters, // query parameters
//       });
//       setBooks(response.data.data);
//       setTotalPages(Math.ceil(response.data.total / response.data.pageSize));
//     } catch (error) {
//       console.error("Error fetching books:", error);
//     }
//   };

//   const handleSearch = (searchParams) => {
//     setFilters({ ...filters, ...searchParams });
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Available Books</h2>
//       <SearchBar onSearch={handleSearch} />

//       {books.length === 0 ? (
//         <p>No books found.</p>
//       ) : (
//         <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" }}>
//           {books.map((book) => (
//             <div key={book.id} style={{ border: "1px solid #ddd", borderRadius: "10px", padding: "10px" }}>
//               <h4>{book.title}</h4>
//               <p>Author: {book.author}</p>
//               <p>Category: {book.category}</p>
//               <p>Price: ${book.price}</p>
//               <button
//                 onClick={() => addToCart(book.id)}
//                 style={{ backgroundColor: "#007bff", color: "white", border: "none", padding: "5px 10px" }}
//               >
//                 Add to Cart
//               </button>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );

//   async function addToCart(bookId) {
//     try {
//       const token = localStorage.getItem("token");
//       await axios.post(
//         "http://localhost:5092/api/cart/add",
//         { bookId, quantity: 1 },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       alert("Book added to cart!");
//     } catch (error) {
//       console.error("Error adding to cart:", error);
//     }
//   }
// }

// export default BookList;


// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import SearchBar from "./SearchBar";

// function BookList({ selectedCategory }) {
//   const [books, setBooks] = useState([]);
//   const [filters, setFilters] = useState({
//     query: "",
//     author: "",
//     category: "",
//     sort: "TitleUp",
//     page: 1,
//   });

//   useEffect(() => {
//     fetchBooks();
//   }, [filters]);

//   const fetchBooks = async () => {
//     try {
//       const token = localStorage.getItem("token");
//       const response = await axios.get("http://localhost:5092/api/book", {
//         headers: { Authorization: `Bearer ${token}` },
//         params: filters,
//       });
//       setBooks(response.data.data || []);
//     } catch (error) {
//       console.error("Error fetching books:", error);
//     }
//   };

//   const handleSearch = (searchParams) => {
//     setFilters({ ...filters, ...searchParams });
//   };

//   return (
//     <div>
//       <SearchBar onSearch={handleSearch} />
//       <h2>Book Catalog</h2>
//       {books.length === 0 ? (
//         <p>No books found.</p>
//       ) : (
//         <ul>
//           {books.map((book) => (
//             <li key={book.id}>
//               {book.title} — {book.author} (${book.price})
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// export default BookList;


import React, { useEffect, useState } from "react";
import axios from "axios";
import SearchBar from "./SearchBar";

function BookList() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const[successMessage, setSuccessMEssage]=useState("");

  // Function to fetch books
  const fetchBooks = async (filters = {}) => {
    try {
      setLoading(true);
      setErrorMessage("");
      setSuccessMEssage("");

      // ✅ Get token from localStorage
      const token = localStorage.getItem("token");

      // Build the query string (optional filtering)
      const params = new URLSearchParams(filters).toString();
      const url = params
        ? `http://localhost:5092/api/books?${params}`
        : `http://localhost:5092/api/books`;

      // ✅ Send GET request with Authorization header
      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // ✅ Validate the response before updating state
      if (Array.isArray(response.data)) {
        // plain list
      setBooks(response.data);
      } else if (response.data.items && Array.isArray(response.data.items)) {
        // paginated result
        setBooks(response.data.items);
      } else {
        console.warn("Unexpected response format:", response.data);
        setBooks([]);
      }
    } catch (error) {
      console.error("❌ Error fetching books:", error);

      // if (error.response && error.response.status === 401) {
      //   setErrorMessage("Unauthorized. Please log in again.");
      // } else {
      //   setErrorMessage("Failed to load books. Please try again later.");
      // }
      setErrorMessage("Failed to load books. Pkease try again later.");

      setBooks([]); // Prevent map() crash
    } finally {
      setLoading(false);
    }
  };

  // Fetch books when component mounts
  useEffect(() => {
    fetchBooks();
  }, []);

  // Handle search filters from SearchBar
  const handleSearch = (filters) => {
    fetchBooks(filters);
  };
  const handleAddToCart= async(bookId)=>{
    const token=localStorage.getItem("token");
    if(!token){
      setErrorMessage("Please log in to add items to your cart.");
      return;
    }
    try{
      await axios.post(
        "http://localhost:5092/api/cart/add",{bookId, quantity:1},
        {
          headers:{
            Authorization:`Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      setSuccessMEssage("Book added to cart successfully!");
      setTimeout(()=> setSuccessMEssage(""), 2000);
    }
    catch(error){
      console.error("❌ Error adding to cart:", error);
      setErrorMessage("Failed to add book to cart. Please try again.");
    }
  };

  // ✅ Loading State
  if (loading) {
    return <p>Loading books...</p>;
  }

  // ✅ Render UI
  return (
    <div style={{ padding: "20px" }}>
      <h2>📚 Book List</h2>

      <SearchBar onSearch={handleSearch} />

      {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}
      {successMessage && <p style={{color: "green"}}>{successMessage}</p>}
      {Array.isArray(books) && books.length > 0 ? (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "20px",
          }}
        >
          <thead>
            <tr>
              <th style={thStyle}>Title</th>
              <th style={thStyle}>Author</th>
              <th style={thStyle}>Category</th>
              <th style={thStyle}>Price</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.id}>
                <td style={tdStyle}>{book.title}</td>
                <td style={tdStyle}>{book.author}</td>
                <td style={tdStyle}>{book.category}</td>
                <td style={tdStyle}>${book.price?.toFixed(2)}</td>
                <td style={tdStyle}>
             <button
              onClick={() => handleAddToCart(book.id)}
              style={{
              backgroundColor:"#4CAF50",
              color:"white",
              border:"none",
              padding:"8px, 12px",
              cursor:"pointer",
              borderRadius:"6px",
            }}
              >
                Add to Cart
              </button>
              </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No books available.</p>
      )}
      
    </div>
  );
}

// Table styling
const thStyle = {
  borderBottom: "1px solid #ddd",
  padding: "10px",
  backgroundColor: "#f4f4f4",
  textAlign: "left",
};

const tdStyle = {
  borderBottom: "1px solid #ddd",
  padding: "10px",
};

export default BookList;
