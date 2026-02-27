# Guide de Déploiement Yafit Body

## Option 1 : Déploiement sur Vercel (Recommandé - 100% Gratuit)

1. **Télécharger le code** depuis v0 (cliquez sur les 3 points → Download ZIP)

2. **Installer sur votre ordinateur** :
   ```bash
   # Extraire le ZIP
   # Ouvrir un terminal dans le dossier
   npm install
   ```

3. **Créer un compte Vercel** : https://vercel.com (gratuit)

4. **Déployer** :
   - Connectez votre GitHub
   - Créez un nouveau dépôt GitHub avec votre code
   - Sur Vercel : "New Project" → Sélectionnez votre dépôt
   - Cliquez "Deploy"

5. **Ajouter votre variable d'environnement** :
   - Dans Vercel → Settings → Environment Variables
   - Ajoutez : `BREVO_API_KEY` = votre clé

## Option 2 : Netlify (Alternative gratuite)

1. Compte sur https://netlify.com
2. Déposez votre dossier ZIP directement sur Netlify
3. Configurez la variable d'environnement BREVO_API_KEY

## Option 3 : Hébergement traditionnel

Pour un hébergement classique, il faut exporter en statique :
```bash
npm run build
```

## Après le déploiement

### 1. Google Search Console
- Allez sur https://search.google.com/search-console
- Ajoutez votre site
- Soumettez le sitemap : https://votresite.com/sitemap.xml

### 2. Google My Business (CRUCIAL pour recherches locales)
- Allez sur https://business.google.com
- Créez une fiche pour "Yafit Body"
- Ajoutez : adresse, téléphone, horaires, photos
- Ceci est ESSENTIEL pour apparaître dans "salle de sport Dakar"

### 3. Mettre à jour le sitemap.xml
Remplacez `https://yafitbody.com` par votre vrai nom de domaine dans :
- `/public/sitemap.xml`
- `/public/robots.txt`

## Nom de domaine personnalisé (optionnel)

Si vous voulez acheter un domaine comme "yafitbody.com" :
- Achetez sur Namecheap, GoDaddy, etc. (~10-15$/an)
- Connectez-le à Vercel dans les paramètres du projet

## Support

- Vercel: https://vercel.com/docs
- Next.js: https://nextjs.org/docs
