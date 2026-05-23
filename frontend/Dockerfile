FROM node:22-alpine

WORKDIR /app

# Copy package.json
COPY package.json ./

# Install dependencies
RUN npm install

# Copy all project files
COPY . .

# Expose the Vite dev port (usually 5173, but we can stick to 4173 or change to 5173)
EXPOSE 5173

# Run the dev server
CMD ["npx", "vite", "dev", "--host", "0.0.0.0"]
