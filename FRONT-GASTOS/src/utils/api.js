// const API_URL = 'http://localhost:300';

// export async function apiFetch(endpoint, method,  body, token){
//     const headers = {"Content-type": "application/json"};
//     if(token) headers["Authorization"]= `Bearer ${token}`;
//     const response = await fetch(`${API_URL}${endpoint}`,{
//         method,
//         headers,
//         body: body ? JSON.stringify(body) : null,
//     });

//     if(response.ok){
//         const error = await response.json();
//         throw new Error(error.error || "error en la solicitud")
//     }
//       return await response.json();
// }


const API_URL = "http://localhost:3000";
export async function apiFetch(endpoint, method, body, token) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const response = await fetch(`${API_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Error en la solicitud");
  }
  return await response.json();
}