# 1) build du front React
FROM node:22-alpine AS front
WORKDIR /app
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

# 2) build de l'API avec le front dans static
FROM maven:3.9-eclipse-temurin-21 AS back
WORKDIR /app
COPY backend/pom.xml ./
RUN mvn -q dependency:go-offline
COPY backend/src ./src
COPY --from=front /app/dist ./src/main/resources/static
RUN mvn -q -DskipTests package

# 3) lancement
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=back /app/target/*.jar app.jar
CMD ["java", "-XX:MaxRAMPercentage=75", "-jar", "app.jar"]
