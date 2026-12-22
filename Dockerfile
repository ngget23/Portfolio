# For a later Railway deployment. Nothing is deployed by adding this file.
FROM node:22-alpine
WORKDIR /app
COPY . .
RUN npm run build
USER node
CMD ["npm", "start"]
