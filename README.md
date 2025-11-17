# Cash Control 💰

Un'applicazione web moderna per la gestione intelligente del denaro, sviluppata con Next.js e TypeScript.

## Funzionalità

### ✅ Gestione Denaro
- **Ripartizione automatica del budget** con percentuali personalizzabili
- **6 categorie predefinite:**
  - Sopravvivenza (55%)
  - Investimenti a lungo termine (10%)
  - Beneficenza (10%)
  - Formazione (10%)
  - Sicurezza (10%)
  - Divertimento (5%)
- **Gestione entrate** con calcolo automatico delle tasse
- **Tracciamento spese** per categoria
- **Visualizzazione budget** con grafici e riepiloghi
- **Organizzazione per mese e anno**
- **Modifica percentuali categorie** secondo le tue esigenze

### 🚧 In arrivo
- **Goal Setter** - Definisci e raggiungi obiettivi finanziari
- **Gestione Debiti** - Traccia e pianifica i pagamenti

## Tecnologie Utilizzate

- **Next.js 15** - Framework React con App Router
- **TypeScript** - Type safety e migliore developer experience
- **Tailwind CSS** - Styling moderno e responsive
- **JSON Storage** - Database semplice basato su file

## Installazione

```bash
# Clona il repository
git clone <repository-url>
cd Cash-Control

# Installa le dipendenze
npm install

# Avvia il server di sviluppo
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000) nel tuo browser.

## Utilizzo

### 1. Inserire un'entrata
- Vai su "Gestione Denaro"
- Compila il form "Aggiungi Entrata"
- Inserisci importo, descrizione e percentuale tasse (opzionale)
- Il sistema calcolerà automaticamente la ripartizione nelle categorie

### 2. Aggiungere una spesa
- Usa il form "Aggiungi Spesa"
- Seleziona la categoria appropriata
- L'importo verrà scalato automaticamente dal budget della categoria

### 3. Modificare le categorie
- Clicca su "Modifica Categorie"
- Personalizza nome, colore e percentuale di ogni categoria
- Le percentuali totali non possono superare 100%

### 4. Navigare tra i mesi
- Usa i selettori di mese e anno per visualizzare budget diversi
- Ogni mese mantiene il proprio storico separato

## Struttura del Progetto

```
Cash-Control/
├── app/                      # Next.js App Router
│   ├── api/                  # API Routes
│   │   ├── budget/          # Endpoint budget mensile
│   │   ├── categories/      # Endpoint categorie
│   │   ├── expense/         # Endpoint spese
│   │   └── income/          # Endpoint entrate
│   ├── gestione-denaro/     # Pagina gestione denaro
│   │   └── categorie/       # Pagina modifica categorie
│   ├── globals.css          # Stili globali
│   ├── layout.tsx           # Layout principale
│   └── page.tsx             # Homepage
├── components/               # Componenti React
│   ├── BudgetOverview.tsx   # Dashboard budget
│   ├── ExpenseForm.tsx      # Form spese
│   ├── ExpenseList.tsx      # Lista spese
│   └── IncomeForm.tsx       # Form entrate
├── lib/                      # Utilities
│   ├── db.ts                # Database logic
│   └── types.ts             # TypeScript types
├── data/                     # Database JSON (auto-generato)
└── package.json
```

## Come Funziona

### Ripartizione del Budget

Quando inserisci un'entrata:

1. Il sistema calcola le tasse (se specificate)
2. Sottrae le tasse dall'importo totale
3. Ripartisce l'importo netto nelle categorie secondo le percentuali
4. Ogni categoria riceve il suo budget allocato

Esempio con €2000 di entrata e 20% di tasse:
- Totale: €2000
- Tasse (20%): €400
- Netto: €1600

Ripartizione:
- Sopravvivenza (55%): €880
- Investimenti (10%): €160
- Beneficenza (10%): €160
- Formazione (10%): €160
- Sicurezza (10%): €160
- Divertimento (5%): €80

### Tracciamento Spese

Ogni spesa:
- Viene assegnata a una categoria
- Scala l'importo dal budget allocato della categoria
- Mostra il rimanente disponibile
- Viene tracciata con data e descrizione

## Script Disponibili

```bash
# Sviluppo
npm run dev

# Build per produzione
npm run build

# Avvia versione produzione
npm start

# Linting
npm run lint
```

## Personalizzazione

### Modificare le categorie predefinite

Modifica il file `lib/db.ts` nella sezione `DEFAULT_CATEGORIES`:

```typescript
const DEFAULT_CATEGORIES: BudgetCategory[] = [
  {
    id: uuidv4(),
    name: 'Nome Categoria',
    percentage: 25,
    color: '#HEX_COLOR',
    order: 1,
  },
  // ... altre categorie
]
```

### Aggiungere nuove funzionalità

1. Aggiungi i tipi in `lib/types.ts`
2. Crea le API routes in `app/api/`
3. Sviluppa i componenti in `components/`
4. Integra nelle pagine in `app/`

## Roadmap

- [ ] Esportazione dati in CSV/Excel
- [ ] Grafici e statistiche avanzate
- [ ] Goal Setter per obiettivi finanziari
- [ ] Gestione debiti
- [ ] Multi-utente con autenticazione
- [ ] App mobile (React Native)
- [ ] Notifiche e promemoria
- [ ] Import da estratti conto

## Licenza

MIT

## Contributi

I contributi sono benvenuti! Sentiti libero di aprire issues e pull requests.
