FROM node:18

WORKDIR /app

COPY source_code/package*.json ./
RUN npm install

COPY source_code .

CMD ["node", "app.js"]