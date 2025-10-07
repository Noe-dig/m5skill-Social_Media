let parent = document.querySelector("#article__list");

let articleElement = document.createElement("article");
articleElement.className = "post-Article";

let userName = document.createElement("h2");
userName.className = "user-name";
//userName.innerText = userName[i];

let postImage = document.createElement("img");
postImage.className = "post-Image_Content";
//postImage.innerText = postImageContent[i];

let postButton1 = document.createElement("button");
postButton1.className = "button-Like";

// likes.innerText = postLikes[i];

let postButton2 = document.createElement("button");
postButton2.className = "button-Comment";

let postButton3 = document.createElement("button");
postButton3.className = "button-Share";

let postButton4 = document.createElement("button");
postButton4.className = "button-Bookmark";

let postFooter = document.createElement("footer");
postFooter.className = "post-Commentcontainer";

articleElement.append(userName, postImage, postButton1, postButton2, postButton3, postButton4, postFooter);
parent.append(articleElement);

console.log(parent.innerHTML);
