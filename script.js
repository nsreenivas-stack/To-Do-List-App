// Get the input field element by its ID
const inputBox = document.getElementById("inputBox");
// Get the list container (UL) element by its ID
const listContainer = document.getElementById("listContainer");

// Function to add a new task when the 'Add' button is clicked
function addTask() {
  // 1. Validation: Check if the input field is empty
  if (inputBox.value === "") {
    alert("You must write something!");
  } else {
    // 2. Create the new list item (LI)
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;

    // 3. Append the new LI to the UL (listContainer)
    listContainer.appendChild(li);

    // 4. Create the cross icon (X) for deletion within a span tag
    let span = document.createElement("span");
    // \u00d7 is the HTML entity for the multiplication sign (×), which looks like a cross.
    span.innerHTML = "\u00d7";
    li.appendChild(span);
  }

  // 5. Clear the input field after adding the task
  inputBox.value = "";

  // 6. Save the updated list to local storage
  saveData();
}

// Add an event listener to the UL to handle clicks on the task items or the delete icons
listContainer.addEventListener(
  "click",
  function (e) {
    // Check if the clicked element is a List Item (LI)
    if (e.target.tagName === "LI") {
      // Toggle the 'checked' class to mark as completed/uncompleted
      e.target.classList.toggle("checked");
      saveData();
    }
    // Check if the clicked element is the Span (the delete 'x' icon)
    else if (e.target.tagName === "SPAN") {
      // Remove the parent element of the span (which is the LI task itself)
      e.target.parentElement.remove();
      saveData();
    }
  },
  false
); // The 'false' parameter is optional but standard for useCapture.

// Function to save the current task list content to the browser's local storage
function saveData() {
  // Stores the entire HTML content of the UL under the key 'data'
  localStorage.setItem("data", listContainer.innerHTML);
}

// Function to retrieve and display the saved task list when the app is opened
function showList() {
  // Retrieves the content stored under the key 'data'
  listContainer.innerHTML = localStorage.getItem("data");
}

// Call showList() when the page loads to display any previously saved tasks
showList();
