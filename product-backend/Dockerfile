FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src

COPY *.sln .
COPY */*.csproj ./
RUN for file in $(ls *.csproj); do mkdir -p ${file%.*}/ && mv $file ${file%.*}/; done

RUN dotnet restore

COPY . .

RUN mkdir -p /app/SqlQueries && \
    cp -r ./ProductMicroservice.DataAccess/SqlQueries /app/

WORKDIR /src/ProductMicroservice.Api
RUN dotnet publish -c Release -o /app/out

FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime
WORKDIR /app

COPY --from=build /app/out .
COPY --from=build /app/SqlQueries ./SqlQueries

EXPOSE 5155
ENTRYPOINT ["/bin/sh", "-c", "\
  echo '⏳ Waiting for PostgreSQL...'; \
  for i in $(seq 1 30); do \
  timeout 1 bash -c 'cat < /dev/null > /dev/tcp/postgres/5432' 2>/dev/null && break; \
  echo 'Postgres not ready yet... retrying'; \
  sleep 1; \
  done; \
  echo 'PostgreSQL is up - starting app'; \
  dotnet ProductMicroservice.Api.dll"]