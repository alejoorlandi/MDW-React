export async function fetchData() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");
  const jsonUsers = await response.json();
  return jsonUsers;
}
