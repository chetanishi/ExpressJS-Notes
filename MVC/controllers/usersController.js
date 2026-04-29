// import { userList } from "../models/usersModel.js";
  import { userList } from "../models/usersModel.js";

export function handleUsers(req, resp) {
  const usersData = userList(); // Get data from model
  resp.render("users", { users: usersData }); // Send data to view
}