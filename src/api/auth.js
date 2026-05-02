import axios from "axios";

export const get_Token = async () => {
  const res = await axios.post("http://20.207.122.201/evaluation-service/auth", {
    email: "anjali_desai@srmap.edu.in",
    name: "Anjali Desai",
    roll_No: "AP23110010509",
    access_Code: "your_code",
    client_ID: "your_clientID",
    client_Secret: "your_secret"
  });

  return res.data.access_token;
};