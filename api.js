async function buscarEndereco() {
            const cep = document.getElementById('CEP').value.replace(/\D/g, '');
            const resultadoDiv = document.getElementById('resultado');

            if (cep.length !== 8) {
                resultadoDiv.innerHTML = "<span style='color: red;'>Por favor, digite um CEP válido.</span>";
                return;
            }

            resultadoDiv.innerHTML = "Buscando...";

            try {
                const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
                const dados = await response.json();

                if (dados.erro) {
                    resultadoDiv.innerHTML = "<span style='color: red;'>CEP não encontrado!</span>";
                } else {
                    resultadoDiv.innerHTML = `
                        <p><strong>Logradouro:</strong> ${dados.logradouro || 'Não informado'}</p>
                        <p><strong>Bairro:</strong> ${dados.bairro || 'Não informado'}</p>
                        <p><strong>Cidade:</strong> ${dados.localidade}</p>
                        <p><strong>Estado:</strong> ${dados.uf}</p>
                    `;
                }
            } catch (erro) {
                resultadoDiv.innerHTML = "<span style='color: red;'>Erro ao buscar o CEP.</span>";
            }
        }