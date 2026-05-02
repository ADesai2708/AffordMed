import axios from "axios";

export const getAuthToken = async () => {
  const res = await axios.post(
    "/evaluation-service/auth",
    {
      email: "anjali_desai@srmap.in",
      name: "Anjali Desai",
      rollNo: "AP23110010509",
      accessCode: "QkbpxH",
      clientID: "8d7a15bb-de7b-4140-827c-dc8b5389689a",
      clientSecret: "PFvDvrhppeHmVdHt",
    }
  );

  return res.data.access_token;
};