# 🏸 Sistema de Detecção e Tradução de Imagens (OCR + NMT)

Este projeto implementa um sistema web completo para detecção de texto em imagens (simulando YOLO/OCR), pós-processamento, e tradução neural (NMT). O frontend é construído com React e Tailwind CSS e o backend utiliza Node.js/Express para gerenciar a chave da API e orquestrar as chamadas à API do Google Gemini.

---

## 🛡️ Segurança
A chave secreta da API do Google Gemini é gerenciada exclusivamente no lado do servidor (server.js), garantindo que ela nunca seja exposta no código do navegador (frontend).

---

## ✨ Funcionalidades
**Upload** Múltiplo e Reordenação: Carregue várias imagens e reorganize-as usando Drag & Drop.

**Detecção de Texto (OCR/YOLO):** Usa o modelo multimodal Gemini para detectar texto em balões e painéis, extraindo-o de forma estruturada e aplicando caixas delimitadoras (Bounding Boxes).

**Pós-Processamento Inteligente:** Formatação automática do texto extraído para garantir coesão e ordem de leitura correta (direita para esquerda, cima para baixo, como em mangás/manhwas).

**Revisão com IA:** Função para usar o Gemini para revisar e aprimorar a gramática e a fluidez do texto OCR.

**Tradução Neural:** Tradução automática do texto processado para o idioma de destino escolhido (via Gemini).

**Persistência de Dados:** Integração com Firebase Firestore para autenticação de usuário (anônima) e salvamento de traduções.

**Exportação:** Salve o texto processado/traduzido como .TXT ou .PDF.

## ⚙️ Configuração e Instalação
Para executar este projeto localmente, você precisa ter Node.js e npm (ou yarn) instalados.

### Pré-requisitos
Node.js

Uma chave de API do Google Gemini (necessária apenas no server.js).
```bash
# Chave da API do Gemini (MANTIDA NO BACKEND para segurança)
const GEMINI_API_KEY = "Sua chave aqui"; 
```

### 1️⃣ Clone o repositorio
```bash
git clone 
```
### 2️⃣ abra a pasta raiz
```bash
cd PROJETO-TRADUCAO-GEMINI
```
3️⃣ execute o sistema
```bash
# Inicialize o Node.js
npm init -y

# Instale Express, Body-Parser e Axios (para requisições ao Gemini)
npm install express body-parser axios
```
---

## 📂 Estrutura do projeto

```bash
📦 projeto-traducao-gemini/
 ┣ 📂 public/             # pasta publica
 ┃  ┃ 📜 index.html       # Frontend (com o código React)
 ┃  ┗ 📜 style.css        # Website styling
 ┣ 📜 server.js           # Backend (com a chave Gemini)
 ┗ 📜 README.md           # Documentação do projeto
```
---

## ▶️ Como Executar
Execute o servidor Node.js a partir da pasta raiz do projeto:

```bash
    node server.js
```

Após iniciar, o terminal exibirá:

```bash
    Servidor backend rodando em http://localhost:3000
    Acesse o sistema: http://localhost:3000/index.html
    Atenção: A chave da API do Gemini está segura no backend.
```

Abra seu navegador e acesse o endereço fornecido para utilizar o sistema.

---

## 🔗 Integração Firebase

A aplicação utiliza o Firebase para persistência (salvamento de traduções). Se precisar de autenticação real ou acesso a dados específicos, você deve configurar o seu __firebase_config no index.html ou em variáveis de ambiente no servidor. Atualmente, ele opera em modo de demonstração com autenticação anônima.

---

## 🧰 Ferramentas & Tecnologias
| Categoria | Ferramentas |
|-----------|-------------|
| **Frontend** | HTML5, React e Tailwind CSS |
| **Backend**  | Node.js, Express.js |
| **Icones** | Font Awesome / Boxicons |
| **API** | Google Gemini API (v1beta) |
| **Modelos de IA** | gemini-2.0-flash (OCR, Revisão, Tradução) |
| **OCR/Visão** | Gemini Vision (Simulação YOLO/Bounding Box) |
| **Tradução** | NMT (Neural Machine Translation) via Gemini |
| **Banco de Dados** | Firebase Firestore (Persistência de Dados) |
| **Comunicação HTTP** | Axios (No Backend) |
| **Utilitários** | jsPDF (Exportação para PDF) |
| **Segurança** | Separação Frontend/Backend (API Key Hiding) |

---

## 📬 Contato
 
- LinkedIn: [LinkedIn](www.linkedin.com/in/fransoar-araújo)  
- GitHub: [GitHub](https://github.com/FransoarAraujo)  
- Portifolio: [Portfolio]()

---

Made by **Fransoar Araújo**



