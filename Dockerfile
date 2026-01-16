FROM node:alpine

WORKDIR /app

COPY notif.js .

RUN npm install cheerio dotenv

CMD ["node", "notif.js"]

