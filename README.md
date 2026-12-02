# AutoFinder IA

Application Streamlit qui traduit une recherche de voiture en français en critères, puis compare et classe des annonces.

## Lancer en local

```bash
pip install -r requirements.txt
streamlit run app.py
```

Ou avec Docker :

```bash
docker build -t autofinder-ia .
docker run -p 8501:8501 autofinder-ia
```

Puis ouvre http://localhost:8501

## Héberger le site sur un serveur (VPS)

L'architecture :

```
Internet ──► Caddy (ports 80/443, HTTPS automatique) ──► app Streamlit (port 8501, interne)
```

### 1. Louer un serveur

N'importe quel VPS Linux Ubuntu 22.04/24.04 avec 1 Go de RAM minimum convient
(OVH, Hetzner, Scaleway, DigitalOcean… ~4 à 6 €/mois).

### 2. Faire pointer ton domaine vers le serveur

Chez ton registrar, crée un enregistrement DNS **A** :
`autofinder.mon-domaine.fr → <IP du serveur>`.

### 3. Installer en une commande

Connecte-toi au serveur en SSH puis lance :

```bash
curl -fsSL https://raw.githubusercontent.com/zicousma-lang/autofinder-ia/main/deploy/install.sh -o install.sh
sudo bash install.sh autofinder.mon-domaine.fr
```

> Si le dépôt est privé, clone-le d'abord manuellement dans `/opt/autofinder-ia`
> (avec un token ou une clé SSH), puis lance `sudo bash /opt/autofinder-ia/deploy/install.sh autofinder.mon-domaine.fr`.

Le script installe Docker, configure le pare-feu (SSH, HTTP, HTTPS), récupère le code
dans `/opt/autofinder-ia` et démarre le site. Le certificat HTTPS est obtenu automatiquement.

### Mettre à jour le site

```bash
sudo bash /opt/autofinder-ia/deploy/update.sh
```

### Commandes utiles

```bash
cd /opt/autofinder-ia
docker compose ps          # état des services
docker compose logs -f     # journaux en direct
docker compose restart     # redémarrer
docker compose down        # arrêter
```

## Alternative gratuite sans serveur

[Streamlit Community Cloud](https://share.streamlit.io) : connecte ton compte GitHub,
choisis ce dépôt et le fichier `app.py`. Le site est en ligne en quelques minutes
(sous-domaine `*.streamlit.app`, l'app se met en veille sans visites).
