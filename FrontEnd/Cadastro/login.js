async function login() {
  const email = document.getElementById("email").value.trim().toLowerCase();
  const senha = document.getElementById("senha").value;

  const res = await fetch("http://localhost:3001/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, senha })
  });

  const data = await res.json();

  console.log(data);

  if (data.ok) {
    alert("Login realizado com sucesso");
    localStorage.setItem("usuario_id", data.usuario_id);
    window.location.href = "../Calculadora/index.html";
  } else {
    alert(data.erro || "Erro ao fazer login");
  }
}
