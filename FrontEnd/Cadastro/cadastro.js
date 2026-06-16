async function cadastrar() {
  const nome = document.getElementById("nome").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const senha = document.getElementById("senha").value;

  const res = await fetch("http://localhost:3001/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ nome, email, senha })
  });

  const data = await res.json();

  console.log(data);

  if (data.ok) {
    alert("Conta criada com sucesso");
    window.location.href = "login.html";
  } else {
    alert(data.erro || "Erro ao criar conta");
  }
}
