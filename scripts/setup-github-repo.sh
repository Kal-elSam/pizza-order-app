#!/bin/bash

# Script para conectar el repositorio local con un nuevo repositorio de GitHub
# Uso: ./scripts/setup-github-repo.sh YOUR_USERNAME REPO_NAME

if [ -z "$1" ] || [ -z "$2" ]; then
  echo "❌ Error: Debes proporcionar tu nombre de usuario de GitHub y el nombre del repositorio"
  echo ""
  echo "Uso: ./scripts/setup-github-repo.sh YOUR_USERNAME REPO_NAME"
  echo ""
  echo "Ejemplo: ./scripts/setup-github-repo.sh Kal-elSam pizza-perfect-order"
  exit 1
fi

USERNAME=$1
REPO_NAME=$2

echo "🚀 Configurando repositorio remoto..."
echo ""

# Verificar si ya existe un remoto
if git remote | grep -q "origin"; then
  echo "⚠️  Ya existe un remoto 'origin'. ¿Deseas eliminarlo y crear uno nuevo? (y/n)"
  read -r response
  if [ "$response" = "y" ] || [ "$response" = "Y" ]; then
    git remote remove origin
    echo "✅ Remoto anterior eliminado"
  else
    echo "❌ Operación cancelada"
    exit 1
  fi
fi

# Agregar el nuevo remoto
echo "📡 Agregando remoto: https://github.com/$USERNAME/$REPO_NAME.git"
git remote add origin "https://github.com/$USERNAME/$REPO_NAME.git"

# Asegurar que estamos en la rama main
echo "🌿 Configurando rama main..."
git branch -M main

# Verificar el estado
echo ""
echo "✅ Configuración completada!"
echo ""
echo "📋 Estado del repositorio:"
git remote -v
echo ""
echo "📝 Para subir el código, ejecuta:"
echo "   git push -u origin main"
echo ""
echo "💡 Asegúrate de que el repositorio ya existe en GitHub antes de hacer push"

