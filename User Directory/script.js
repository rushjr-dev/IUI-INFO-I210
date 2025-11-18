// Iniralize an empty array to store user data
let users = [];

// Get a reference to the user list element
const userList = document.getElementById("userList");

// Fetch the data from API endpoint with fetch()

fetch('http://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(data => {
        // Store the fetched data in the users array
        users = data;
        // Function to display the user data
        renderusers(users);
    });

    // Define a function to displau user data
    function renderusers(list){
        // Convert the array into html <li> element using map()

        userList.innerHTML = list.map(user => `
            <li>
                <strong>${user.name}</strong><br>
                <small>${user.email}</small>
            </li>
            `).join('');
    }

// Filter functionality

// add a click event Listener to filter button
// this will run when the filter button is clicked
document.getElementById("FilterBtn").addEventListener("click" , () =>{
   
    const keyword = document.getElementById("FilterInput").value.toLowerCase();

// Use .filter() to create a new array of users that matches the search keyword

const filtered = users.filter(u => u.name.toLowerCase().includes(keyword));

renderusers(filtered);
});

// Sort functions (A-Z)

document.getElementById("sortAsc").addEventListener("click", () => {

    const sorted = [...users].sort((a,b) => a.name.localeCompare(b.name));

    renderusers(sorted);
})


// Sort functionality (Z-A)
// When clicked should display data in descending order
document.getElementById("sortDesc").addEventListener("click", () => {
    const sorted = [...users].sort((a,b) => b.name.localeCompare(a.name));

    renderusers(sorted);
})