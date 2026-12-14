const KEY = "loggedBlogUser";

function getUser() {
  const rawLoggedInUser = window.localStorage.getItem(KEY);
  return rawLoggedInUser ? JSON.parse(rawLoggedInUser) : null;
}
function saveUser(user) {
  window.localStorage.setItem(KEY, JSON.stringify(user));
}
function removeUser() {
  window.localStorage.removeItem(KEY);
}

export default { getUser, saveUser, removeUser };
