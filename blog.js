// function change() {
//   const img = document.querySelector(".img-url");
//   const url = prompt("Import your image URL:");
//   if (url) {
//     img.value = url;
//   }
// }
// window.addEventListener("DOMContentLoaded", () => {
//   const posts = JSON.parse(localStorage.getItem("blogPosts")) || [];
//   posts.forEach((post, index) => addPostToDOM(post, index));
// });






function change() {
  const input = document.querySelector(".img-url");
  const url = prompt("Import your image URL:");
  if (url) {
    input.value = url;
  }
}

// Load saved posts on page load
window.addEventListener("DOMContentLoaded", () => {
  const savedPosts = JSON.parse(localStorage.getItem("blogPosts")) || [];
  savedPosts.forEach((post, index) => addPostToDOM(post, index));
});

document.querySelector(".Add-post").addEventListener("click", function (e) {
  e.preventDefault();

  const title = document.querySelector(".post-title").value;
  const imageUrl = document.querySelector(".img-url").value;
  const text = document.querySelector("#textArea").value;

  if (!title || !text) {
    alert("Title and text are required.");
    return;
  }

  const posts = JSON.parse(localStorage.getItem("blogPosts")) || [];

  const newPost = { title, imageUrl, text };
  posts.push(newPost);
  localStorage.setItem("blogPosts", JSON.stringify(posts));

  addPostToDOM(newPost, posts.length - 1);

  // Clear form
  document.querySelector(".post-title").value = "";
  document.querySelector(".img-url").value = "";
  document.querySelector("#textArea").value = "";
});

function addPostToDOM(post, index) {
  const postItem = document.createElement("li");
  postItem.classList.add("post");
  postItem.dataset.index = index;

  postItem.innerHTML = `
    <h2>${post.title}</h2>
    ${post.imageUrl
      ? `<img src="${post.imageUrl}" alt="Post image" style="max-width: 100%; display: block;">`
      : ""
    }
    <p>${post.text}</p>
    <button onclick="editPost(${index})">Edit</button>
   <button onclick="deletePost(${index})">Delete</button>
  `;


  document.querySelector(".All-Past").appendChild(postItem);
}

function deletePost(index) {
  let posts = JSON.parse(localStorage.getItem("blogPosts")) || [];
  posts.splice(index, 1);
  localStorage.setItem("blogPosts", JSON.stringify(posts));
  refreshPosts();
}

function editPost(index) {
  let posts = JSON.parse(localStorage.getItem("blogPosts")) || [];
  const post = posts[index];

  const newTitle = prompt("Edit title:", post.title);
  const newImageUrl = prompt("Edit image URL:", post.imageUrl);
  const newText = prompt("Edit content:", post.text);

  if (newTitle && newText) {
    posts[index] = {
      title: newTitle,
      imageUrl: newImageUrl || "",
      text: newText,
    };
    localStorage.setItem("blogPosts", JSON.stringify(posts));
    refreshPosts();
  }
}

function refreshPosts() {
  const postList = document.querySelector(".All-Past");
  postList.innerHTML = ""; // Clear current list
  const updatedPosts = JSON.parse(localStorage.getItem("blogPosts")) || [];
  updatedPosts.forEach((post, index) => addPostToDOM(post, index));
}
