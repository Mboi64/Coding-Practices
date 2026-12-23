const forumLatest =
  "https://cdn.freecodecamp.org/curriculum/forum-latest/latest.json";
const forumTopicUrl = "https://forum.freecodecamp.org/t/";
const forumCategoryUrl = "https://forum.freecodecamp.org/c/";
const avatarUrl = "https://cdn.freecodecamp.org/curriculum/forum-latest";
const postContainer = document.getElementById("posts-container");

const allCategories = {
  299: { category: "Career Advice", className: "career" },
  409: { category: "Project Feedback", className: "feedback" },
  417: { category: "freeCodeCamp Support", className: "support" },
  421: { category: "JavaScript", className: "javascript" },
  423: { category: "HTML - CSS", className: "html-css" },
  424: { category: "Python", className: "python" },
  432: { category: "You Can Do This!", className: "motivation" },
  560: { category: "Back-End Development", className: "backend" },
};

function timeAgo(time) {
  const timeStamp = new Date(time);
  const curr = new Date();
  const minuteConversion = 60 * 60 * 1000; // milsec * 60 secs * 60 mins

  if (curr - timeStamp < minuteConversion) {
    return `${Math.floor((curr - timeStamp) / 1000 / 60)}m ago`;
  }

  if (curr - timeStamp < 24 * minuteConversion) {
    return `${Math.floor((curr - timeStamp) / 1000 / 60 / 60)}h ago`;
  }

  return `${Math.floor((curr - timeStamp) / 1000 / 60 / 60 / 24)}d ago`;
}

const viewCount = (views) =>
  views >= 1000 ? `${Math.floor(views / 1000)}k` : views;

const forumCategory = (id) =>
  id in allCategories
    ? `<a class="category ${allCategories[id].className}" href="${forumCategoryUrl}${allCategories[id].className}/${id}">${allCategories[id].category}</a>`
    : `<a class="category general" href="${forumCategoryUrl}general/${id}">General</a>`;

function avatars(poster, users) {
  let images = ``;

  poster.forEach(({ user_id }) => {
    let userInfo = users.filter(({ id }) => id === user_id)[0];
    images += `<img src="${avatarUrl}${userInfo.avatar_template.replace("{size}", "30")}" alt="${userInfo.name}" />`;
  });

  return images;
}

function showLatestPosts(data) {
  data.topic_list.topics.forEach(
    ({
      id,
      title,
      views,
      posts_count,
      slug,
      posters,
      category_id,
      bumped_at,
    }) => {
      postContainer.innerHTML += `
        <tr>
            <td>
                <a class="post-title" href="${forumTopicUrl}${slug}/${id}">${title}</a>
                ${forumCategory(category_id)}
            </td>
            <td>
                <div class="avatar-container">${avatars(posters, data.users)}</div>
            </td>
            <td><p>${posts_count - 1}</p></td>
            <td><p>${viewCount(views)}</p></td>
            <td><p>${timeAgo(bumped_at)}</p></td>
        </tr>
        `;
    },
  );
}

async function fetchData() {
  try {
    const res = await fetch(forumLatest);
    const data = await res.json();
    showLatestPosts(data);
  } catch (err) {
    console.log(err);
  }
}

fetchData();
