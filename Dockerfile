FROM node:20-alpine

WORKDIR /app

# Copia os manifests e instala apenas dependências de produção
COPY package*.json ./
RUN npm install --omit=dev

# Copia o restante do código
COPY . .

EXPOSE 3000

CMD ["node", "src/index.js"]
