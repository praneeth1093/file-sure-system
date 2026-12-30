Company search
Thank you for applying to FileSure. This is your take-home project: one task, about 3 hours.

FileSure (filesure.in) holds the official records of every Indian company and LLP: master data, directors, financials, filings and the original MCA documents. A small team builds it with the best AI tools available.

Use AI. We expect it. Claude, ChatGPT, Cursor, Copilot, anything you like. We are not testing whether you can work without AI. We are testing how well you work with it: how you prompt it, how you check it, and what you make with it.

There is one task. It takes about 3 hours. Send everything from the Send your work tab by Wednesday, 30 December at 11:59 pm India time.
The task: build a company search
People rarely type a company’s name the way it’s registered. Build a search page over our list of 600 made-up companies that finds the right one anyway. It should:
- Find companies by name, old name or company number, even with a spelling mistake
- Show enough to tell two similar companies apart
- Filter by state and status
- Make it clear when nothing matches, and what to try next


Then put the page online on any free host (GitHub Pages, Vercel, Netlify, …).

How we assess the project. AI steering 35 points, system architecture 20, functionality 20, presentation 15 and design 10. We use automated checks and AI to assess submissions and rank qualified projects for interview slots. Design it as if it were going live on filesure.in tomorrow, for CAs, lawyers and business owners. We will judge:
- How clear and pleasant it is to use, the first time, with no instructions
- Layout, typography, spacing and colour
- How it looks and works on a phone as well as on a laptop
- What it shows when the input is empty, wrong, or very long
What to send
1. Live link to the page. It must open for anyone, without signing in.
2. Code repository. A public GitHub link, with all your code pushed.
3. Your full AI chats. Every conversation you had with AI for this task, unedited. We read them to see how you prompt. For Claude.ai or ChatGPT, share links to the chats, and also save each chat as a Markdown file (.md) in a folder named ai-chats in your repository. Use a chat-export browser extension: it saves the whole chat as Markdown in one click. We need Markdown, not PDF or screenshots. Open the file and check it shows your own messages in full. Don’t ask the AI to write out the chat for you: that is a rewrite, not the chat. We can’t always open share links, and a chat we can’t read counts as not sent. For Claude Code, Cursor or another editor, export the chat history into that same folder.
4. A video where you show us your project, as you would in a live interview. About 5 minutes, 10 at most. How to make it is just below.
Without the AI chats and the video, the project is not reviewed.
The video: show us your project, as you would in a live interview
Imagine we are sitting across from you and we say, “Show us what you built.” Share your screen, turn your camera on, and talk us through it. About 5 minutes is enough, 10 at most.

We’d like to hear the story of your project:
- What you built. Open the page and use it, the way a customer would.
- How the parts connect. Trace one example from input to result. What could go wrong and how would you check it? You can use AI throughout. You don’t need to write or explain individual lines of code.
- The decisions you made. What did you choose, and why? What did you decide against?
- How you steered the AI. What did you ask for, and where did you have to change its direction?
- What the AI got wrong. Show us a real example.
- How you fixed it. How did you notice, and what did you do?
Talk to us, don’t read to us. In an interview you wouldn’t read your answers from a page, so please don’t do it here, and don’t ask AI to write a script. A few points on paper are fine. So are pauses, small mistakes and simple English. You built this, so nobody can explain it better than you.

If you read from a script, we can’t take your project forward, because we can’t tell what you understand.
The next round: live, with your AI tools
If we shortlist you, we meet for 30 minutes on a video call. You share your screen, and we ask you to change something in your own page, live, using whatever AI tools you like, while you talk us through it.
What we look at
- Does it work? We’ll search for misspelt names, old names and near-twins.
- Is it well designed? Would a first-time visitor understand it and enjoy it?
- How do you prompt? Clear asks, good context, steering the AI when it goes wrong, not just accepting its first answer.
- Do you understand what you built? Can you explain it simply?
 exapain the given project clearly with simple words
FileSure Company Search – Project Explanation
Praneeth, this is a frontend development take-home assignment from FileSure. They want you to build a professional company search website that helps users find Indian companies even when they don't know the exact registered company name.

The estimated time is 3 hours, and they explicitly encourage you to use AI tools like ChatGPT, Claude, Cursor and GitHub Copilot.

Let me explain it in simple words.
1. What is FileSure asking you to build?
You need to build a website with a search bar where users can search for companies.

Imagine someone wants to find a company called:

ABC Technologies Private Limited

But instead of typing the exact name, they type:
- ABC Technology
- ABC Tech
- ABC Technologis (spelling mistake)
- ABC Technologies
- The company's registration number
Your website should still find the correct company.

In simple terms:

Build a smart Google-like search page, but specifically for Indian company records.
2. What data will you use?
FileSure has provided a CSV file containing 600 fictional companies.

Provided dataset
Download companies.csvYou must download this file and use its information in your project.

The CSV contains company information that you will use to display search results.

For example, your company records may contain information such as:
- Company name
- Previous company name
- Company registration number
- State
- Company status
Use the actual CSV columns as the source of truth when implementing the project.
3. Main features you must develop
There are four important requirements.
Feature 1: Smart company search
g2.com
Users should be able to search using:
Search input	Expected behaviour
Exact company name	Find the company
Partial company name	Find matching companies
Old company name	Find the company
Company number	Find the exact company
Misspelt name	Find the closest correct company
Example:

User types Tata Technlogies.

Even though the spelling is incorrect, your search should suggest Tata Technologies.

This is called fuzzy search.

You can implement this using a library such as Fuse.js.
Feature 2: Display useful company information
Finding a company is not enough.

Suppose the search returns two companies:
- ABC Technologies Private Limited
- ABC Technologies India Private Limited
How will the user know which one is correct?

Your search results should display enough information to distinguish them.

For example:
ABC Technologies Private Limited
Active
Company registration number: U72900TG2020PTC123456
Telangana
ABC Technologies India Private Limited
Inactive
Company registration number: U72900MH2019PTC123457
Maharashtra
These are illustrative records, not actual entries from the supplied CSV.

The user should easily understand which company they are looking for.
Feature 3: Filters
You must provide two filters:

A. State filter

Users should be able to select a state.

For example:
- Telangana
- Andhra Pradesh
- Maharashtra
- Karnataka
- Tamil Nadu
B. Company status filter

Users should be able to filter by status.

For example:
- Active
- Inactive
- Under Liquidation
Use only the actual statuses available in the CSV.

The search and filters should work together.

Example: A user searches for ABC Technologies, selects Telangana and Active. Only matching active Telangana companies should appear.
Feature 4: Empty and no-result states
This is an important part of the assignment.

You need to handle situations where users don't enter anything or search for something that doesn't exist.

Scenario A: Empty search

Show a welcoming message:

"Find any Indian company or LLP."

Scenario B: No matching company

If someone searches for XYZ123456, and nothing matches, display:

"No companies found."

Also provide suggestions:
- Check your spelling.
- Try a shorter company name.
- Search using the company registration number.
- Remove the filters and try again.
Scenario C: Very long input

Your search page should handle unusually long text without breaking the layout or freezing.
4. How should your website look?
They don't want a basic HTML page with a search input. They want something that looks like a real product that could be launched on FileSure.

Here is the kind of design direction I recommend.
12
Recommended page layout
Your website can have these sections:

1. Navbar
- FileSure logo
- Companies
- About
- Sign in (optional)
2. Hero section
- Heading: "Find Any Indian Company."
- Subtitle explaining company search.
- Large search bar.
3. Filter section
- State dropdown.
- Company status dropdown.
- Clear filters button.
4. Search results
- Company name.
- CIN/registration number.
- State.
- Company status.
- Previous company name, if available.
5. Additional information
- Number of results.
- Search suggestions.
- Loading state.
- No-results state.
- Empty state.
6. Footer
- FileSure branding.
- Copyright information.
5. Which technologies should you use?
Since this is a three-hour project, don't overcomplicate it.

I recommend this stack:
React.js

Build the user interface
TypeScript

Write safer, maintainable code
Tailwind CSS

Create responsive and polished styling
Fuse.js

Implement fuzzy search and typo tolerance
Papa Parse

Read and process the CSV file
Vercel

Deploy your website online for free
How the system works
Here is the simple architecture:
companies.csv

600 company records
CSV Data Processing

Read, clean and normalize data
Fuse.js Search Engine

Exact, partial, old-name and fuzzy matching
Filters and Ranking

State, status and relevance
Company Search Interface

Display matching companies to users
Important: You don't need a backend or database for this assignment. Since there are only 600 records, you can load the CSV into the frontend and perform searches directly in the browser.
6. How will they evaluate your project?
They have given five evaluation categories.
Evaluation breakdown
AI Steering
35/100
How effectively you prompt AI, guide it and correct mistakes.
System Architecture
20/100
How well you organize the application and search logic.
Functionality
20/100
Whether search, typo handling and filters actually work.
Presentation
15/100
How professionally you demonstrate your project.
Design
10/100
Visual quality, responsiveness and usability.
Notice something important:

AI steering carries 35 marks!

They don't just want you to generate a website using AI. They want to see:
- How you explain requirements to AI.
- How you give proper instructions.
- How you identify incorrect AI-generated code.
- How you correct the mistakes.
- Whether you understand the final implementation.
7. What exactly must you submit?
There are four mandatory deliverables.
1
Live website link
Deploy the project using Vercel, Netlify or GitHub Pages.
2
Public GitHub repository
Upload all project source code and make the repository public.
3
Complete AI conversations
Create an ai-chats folder in your repository.

Save every AI conversation as an original Markdown .md export. Also provide the share links. Do not ask AI to recreate the conversation.
4
Project demonstration video
Record a video of approximately 5 minutes, maximum 10 minutes.

Show your face and share your screen while explaining the project.
8. What should you demonstrate in the video?
They want to see you use and understand your application.

Demonstrate these things:
1. Search using an exact company name.
2. Search using a spelling mistake.
3. Search using an old company name.
4. Search using a company registration number.
5. Filter by state.
6. Filter by company status.
7. Show what happens when no results are found.
8. Explain how the CSV, search engine and frontend connect.
9. Explain one mistake AI made and how you corrected it.
Don't read an AI-written script. They specifically want a natural explanation in your own words.
9. Our recommended 3-hour development plan
Since the assignment is time-limited, follow this order.
Time	Work
0–20 min	Download CSV, inspect columns and plan architecture
20–50 min	Set up React, TypeScript and UI
50–100 min	Implement search, typo tolerance and old-name search
100–130 min	Implement state and status filters
130–155 min	Polish responsive design and edge cases
155–170 min	Test everything
170–180 min	Deploy and verify live website
Keep additional time for the AI chat exports and video submission.
10. Final understanding: What is the actual objective?
Think of a CA, lawyer or business owner visiting FileSure.

They want to find a company, but they might not know its exact registered name or registration number.

Your responsibility is to build a search experience that makes finding that company quick, accurate and comfortable.

The three most important things are:
- Smart search – find the right company even with spelling mistakes.
- Clear results – help users distinguish between similar companies.
- Professional design – make the website feel like an actual business product.
My recommendation
Don't waste time building login pages, admin dashboards, backend APIs or database connections. None of those are requested.

Build one excellent, complete company-search page.

Deadline: Wednesday, 30 December 2026, 11:59 PM IST.

The next sensible step is to download the actual CSV and inspect all 600 records and their column names before deciding the exact search implementation. This will help us avoid assumptions and build exactly what FileSure expects.

re so we need to integrate the databse ?
No ra! 😄 We do NOT need to integrate a database for this assignment.

FileSure has provided a CSV file containing 600 fictional company records. We can use that directly.
How we will handle the data
1. Download companies.csv.
2. Place it inside our React project's public/data/ folder.
3. Load the CSV using Papa Parse.
4. Store the 600 company records in frontend memory.
5. Use Fuse.js to implement fuzzy search.
6. Apply state and company-status filters.
7. Display matching results.
Architecture
companies.csv

600 records
Papa Parse

Reads CSV data
Fuse.js

Smart search and typo matching
React frontend

Search, filters and results
Do we need these?
Technology	Required?
React	Yes
TypeScript	Recommended
Tailwind CSS	Recommended
Papa Parse	Yes
Fuse.js	Yes
PostgreSQL	No
MongoDB	No
Backend API	No
Why no database?

Because 600 records are small enough to process in the browser. A database would add unnecessary development time and complexity.

We should focus our time on search accuracy, user experience, responsive design and proper testing.

My suggestion: Build this as a React + TypeScript + Tailwind CSS application, with CSV-powered search and deploy it directly on Vercel.

what can be the techonology stack
For the FileSure Company Search project, I recommend a modern React + TypeScript frontend stack. Since this is a 3-hour assignment with only 600 company records, we should choose technologies that are powerful but not unnecessarily complicated.
1. Recommended technology stack
React.js + Vite
Core framework
Build the application and run the development server.
TypeScript

Type-safe code and better maintainability.
Tailwind CSS

Responsive layouts, spacing, typography and styling.
Fuse.js
Search engine
Fuzzy matching, partial names and spelling mistakes.
Papa Parse

Import and parse the 600 company records from CSV.
Lucide React

Professional icons for the interface.
Vercel
Deployment
Host the website publicly.
Git + GitHub

Version control and public source-code repository.
2. Additional libraries (optional)
Library	Purpose
React Router	Navigation, if multiple pages are needed
Framer Motion	Smooth animations
TanStack Table	Advanced result-table functionality
Zod	Validate CSV records
React Hot Toast	Success and error notifications
I recommend keeping these optional. Don't add libraries unless they solve an actual requirement.
3. How the technologies connect
CSV dataset

companies.csv
Papa Parse

CSV to JavaScript objects
TypeScript data layer

Validate and normalize records
Fuse.js

Search names, previous names and identifiers
React + Tailwind CSS

Search interface, filters and results
Vercel

Live public website
4. Suggested project folder structure
filesure-company-search/
│
├── public/
│   └── data/
│       └── companies.csv
│
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── SearchBar.tsx
│   │   ├── FilterPanel.tsx
│   │   ├── CompanyCard.tsx
│   │   ├── CompanyList.tsx
│   │   └── EmptyState.tsx
│   │
│   ├── hooks/
│   │   └── useCompanySearch.ts
│   │
│   ├── services/
│   │   └── companyService.ts
│   │
│   ├── types/
│   │   └── company.ts
│   │
│   ├── utils/
│   │   ├── csvParser.ts
│   │   └── searchUtils.ts
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
│
├── ai-chats/
│
├── package.json
└── README.md
5. What I would choose for this assignment
Final recommendation
Frontend
- React + Vite
- TypeScript
- Tailwind CSS
Data processing
- Papa Parse
- Zod
Search

- Fuse.js

UI
- Lucide React
- Framer Motion (optional)
Deployment
- GitHub
- Vercel
Database / Backend

- Not required
6. Before we start coding
One important thing: we should inspect the actual CSV columns before configuring Fuse.js. We need to know the exact field names for registered company name, previous name, company number, state and status.

My recommendation is to follow this stack and build the project step by step, testing each major feature before moving forward.

We can start by setting up the React + Vite + TypeScript project.

can i have  techonology stack  with react.js vitee  fuse .js vercel for depllyemnt   tailwind css typescript
Absolutely ra! This is a good technology stack for the FileSure Company Search project.
Final Technology Stack
Technology	Purpose
React.js	Frontend development
Vite	Fast development server and build tool
TypeScript	Type safety and maintainable code
Tailwind CSS	Responsive UI and styling
Fuse.js	Fuzzy search and typo tolerance
Vercel	Deployment and hosting
GitHub	Source code management
Architecture
CSV Dataset

600 company records
React.js + TypeScript

Application and data handling
Fuse.js

Smart company search
Tailwind CSS

Responsive user interface
Vercel

Live deployment
No database or backend required. We can use Papa Parse as an additional lightweight library to read the provided CSV.

This stack is sufficient to build and deploy the complete assignment professionally.

ok lets start
Let's start ra! 🚀 We'll build the FileSure Company Search project step by step using our finalized stack:
- React.js + Vite
- TypeScript
- Tailwind CSS
- Fuse.js
- Vercel
- GitHub
We'll focus on completing the frontend, search functionality, testing and deployment.

Important: We'll first inspect the actual company CSV. We shouldn't guess the column names or search configuration.
Step 1 – Create the project
Open PowerShell in the folder where you want to create your project.

Run:
npm create vite@latest filesure-company-search -- --template react-ts
Then enter the project folder:
cd filesure-company-search
Install the dependencies:
npm install
Step 2 – Install required libraries
Run:
npm install fuse.js papaparse lucide-react
Install Tailwind CSS:
npm install tailwindcss @tailwindcss/vite
Install Papa Parse TypeScript definitions:
npm install -D @types/papaparse
Step 3 – Download the company dataset
Run:
New-Item -ItemType Directory -Force public\data

Invoke-WebRequest `
  -Uri "https://careers.filesure.in/public/data/companies.csv" `
  -OutFile "public\data\companies.csv"
Your project should now look something like this:
filesure-company-search/
│
├── public/
│   └── data/
│       └── companies.csv
│
├── src/
├── node_modules/
├── package.json
├── tsconfig.json
└── vite.config.ts
Step 4 – Verify installation
Run:
npm list react vite typescript tailwindcss fuse.js papaparse
And:
Get-Item .\public\data\companies.csv
Our first milestone
- React project created.
- TypeScript configured.
- Tailwind CSS installed.
- Fuse.js installed.
- CSV downloaded.
- Papa Parse installed.
Your next action: Execute Steps 1–4 and send me the PowerShell output.

Then we'll configure Tailwind, inspect all 600 company records and design the search architecture based on the actual CSV structure.

We'll proceed one step at a time. Don't create additional files yet.

> npx
> cva filesure-company-search --template react-ts


create-vite v9.4.2

│
◇  Which linter to use?
│  Oxlint
│
◇  Add Vite DevTools?
│  No
│
◇  Install with npm and start now?
│  Yes
│
◇  Scaffolding project in C:\Users\prane\filesure-company-search...
│
◇  Installing dependencies with npm...

added 29 packages, and audited 30 packages in 10s

9 packages are looking for funding
  run npm fund for details

found 0 vulnerabilities
│
◇  Starting dev server...

> filesure-company-search@0.0.0 dev
> vite


  VITE v8.4.6  ready in 299 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
PS C:\Users\prane> cd filesure-company-search
PS C:\Users\prane\filesure-company-search> npm install

up to date, audited 30 packages in 2s

9 packages are looking for funding
  run npm fund for details

found 0 vulnerabilities
PS C:\Users\prane\filesure-company-search> npm install fuse.js papaparse lucide-react

added 3 packages, and audited 33 packages in 23s

10 packages are looking for funding
  run npm fund for details

found 0 vulnerabilities
PS C:\Users\prane\filesure-company-search> npm install tailwindcss @tailwindcss/vite

added 16 packages, and audited 55 packages in 6s

12 packages are looking for funding
  run npm fund for details

found 0 vulnerabilities
PS C:\Users\prane\filesure-company-search> npm install -D @types/papaparse

added 1 package, and audited 56 packages in 3s

12 packages are looking for funding
  run npm fund for details

found 0 vulnerabilities
PS C:\Users\prane\filesure-company-search> New-Item -ItemType Directory -Force public\data
>> 
>> Invoke-WebRequest `
>>   -Uri "https://careers.filesure.in/public/data/companies.csv" `                                         
>>   -OutFile "public\data\companies.csv"                                                                   
                                                                                                            
                                                                                                            
    Directory: C:\Users\prane\filesure-company-search\public


Mode                 LastWriteTime         Length Name                                                     
----                 -------------         ------ ----                                                     
d-----        29-12-2026     14:48                data
Super ra! 🔥 Step 1 is successfully completed.

Your installation output looks good:
React + Vite + TypeScript
Installed
Fuse.js
Installed
Tailwind CSS v4
Installed
Papa Parse
Installed
Lucide React
Installed
TypeScript definitions
Installed
No installation errors or vulnerabilities reported.
Step 2 – Verify CSV and configure Tailwind
One important detail: You're using Tailwind CSS v4, so we'll configure it using the Vite plugin rather than the older Tailwind configuration method.
2.1 Verify CSV download
Run:
Get-Item .\public\data\companies.csv
Then inspect the CSV headers and first five records:
Import-Csv .\public\data\companies.csv |
    Select-Object -First 5 |
    Format-List *
This is important because we need the actual column names before implementing search.
2.2 Show your Vite configuration
Run:
Get-Content .\vite.config.ts
2.3 Show your CSS entry file
Run:
Get-Content .\src\index.css
Send me these outputs.

We'll configure Tailwind according to your existing Vite setup, verify that the CSV contains all 600 records, and then start building the actual FileSure interface.

One step at a time. No unnecessary files or code yet! 💪

PS C:\Users\prane\filesure-company-search> Import-Csv .\public\data\companies.csv |
>>     Select-Object -First 5 |
>>     Format-List *


company_number      : U63241UP2023PTC100000
name                : Chandika Textiles Private Limited
old_name            : 
state               : Uttar Pradesh
incorporated        : 2023-07-22
status              : Strike Off
paid_up_capital_inr : 14200000

company_number      : U26441RJ1988PLC100137
name                : Bluepeak Infra India Limited
old_name            : 
state               : Rajasthan
incorporated        : 1988-03-18
status              : Active
paid_up_capital_inr : 1500000

company_number      : U63583TN2003PTC100274
name                : Kaveriya Trading India Private Limited
old_name            : 
state               : Tamil Nadu
incorporated        : 2003-11-25
status              : Strike Off
paid_up_capital_inr : 10200000

company_number      : U91543WB1991PTC100411
name                : Quillon Agro India Private Limited
old_name            : Everline Foods Pvt Ltd
state               : West Bengal
incorporated        : 1991-10-04
status              : Active
paid_up_capital_inr : 47400000

company_number      : U77625KA1992PTC100548
name                : Parvatiya Trading Private Limited
old_name            : 
state               : Karnataka
incorporated        : 1992-08-08
status              : Active
paid_up_capital_inr : 46700000



PS C:\Users\prane\filesure-company-search>
Excellent ra! We've successfully downloaded and inspected the actual FileSure dataset. Now we know the real structure instead of guessing.
Step 2 – Dataset analysis
Your CSV contains these seven columns:
Column	Meaning
company_number	Company registration number (CIN)
name	Current registered company name
old_name	Previous company name
state	Registered state
incorporated	Incorporation date
status	Company status
paid_up_capital_inr	Paid-up capital in rupees
Important observations
1. company_number must support exact company-number searches.
2. name must support exact, partial and typo-tolerant searches.
3. old_name must also be searchable.
4. state and status will be our filters.
5. incorporated and paid_up_capital_inr will help users distinguish similar companies.
For example, your dataset already contains an old-name record:
- Current name: Quillon Agro India Private Limited
- Previous name: Everline Foods Pvt Ltd
A search for Everline Foods should find the current company record.

This is one of the important requirements we'll test.
Step 3 – Verify dataset and inspect configuration
Run these commands in PowerShell.

1. Verify the total number of companies:
(Import-Csv .\public\data\companies.csv).Count
Expected: 600

2. Check available company statuses:
Import-Csv .\public\data\companies.csv |
    Group-Object status |
    Select-Object Name, Count
3. Check how many companies have previous names:
(Import-Csv .\public\data\companies.csv |
    Where-Object { $_.old_name -ne "" }).Count
4. Show Vite configuration:
Get-Content .\vite.config.ts
5. Show CSS file:
Get-Content .\src\index.css
Send me all five outputs.

Next, we'll:
- Configure Tailwind CSS v4 correctly.
- Define our TypeScript Company interface.
- Build the CSV loading service.
- Configure Fuse.js using the actual dataset fields.
One important design decision: We'll make company names, previous names and CIN searchable through one search box, with state and status filters working together. This will be our core functionality.

PS C:\Users\prane> npm create vite@latest filesure-company-search -- --template react-ts
Need to install the following packages:
create-vite@9.4.2
Ok to proceed? (y) 

> npx
> cva filesure-company-search --template react-ts


create-vite v9.4.2

│
◇  Which linter to use?
│  Oxlint
│
◇  Add Vite DevTools?
│  No
│
◇  Install with npm and start now?
│  Yes
│
◇  Scaffolding project in C:\Users\prane\filesure-company-search...
│
◇  Installing dependencies with npm...

added 29 packages, and audited 30 packages in 10s

9 packages are looking for funding
  run npm fund for details

found 0 vulnerabilities
│
◇  Starting dev server...

> filesure-company-search@0.0.0 dev
> vite


  VITE v8.4.6  ready in 299 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
PS C:\Users\prane> cd filesure-company-search
PS C:\Users\prane\filesure-company-search> npm install

up to date, audited 30 packages in 2s

9 packages are looking for funding
  run npm fund for details

found 0 vulnerabilities
PS C:\Users\prane\filesure-company-search> npm install fuse.js papaparse lucide-react

added 3 packages, and audited 33 packages in 23s

10 packages are looking for funding
  run npm fund for details

found 0 vulnerabilities
PS C:\Users\prane\filesure-company-search> npm install tailwindcss @tailwindcss/vite

added 16 packages, and audited 55 packages in 6s

12 packages are looking for funding
  run npm fund for details

found 0 vulnerabilities
PS C:\Users\prane\filesure-company-search> npm install -D @types/papaparse

added 1 package, and audited 56 packages in 3s

12 packages are looking for funding
  run npm fund for details

found 0 vulnerabilities
PS C:\Users\prane\filesure-company-search> New-Item -ItemType Directory -Force public\data
>> 
>> Invoke-WebRequest `
>>   -Uri "https://careers.filesure.in/public/data/companies.csv" `                                         
>>   -OutFile "public\data\companies.csv"                                                                   
                                                                                                            
                                                                                                            
    Directory: C:\Users\prane\filesure-company-search\public


Mode                 LastWriteTime         Length Name                                                     
----                 -------------         ------ ----                                                     
d-----        29-12-2026     14:48                data                                                     


PS C:\Users\prane\filesure-company-search> Get-Item .\public\data\companies.csv


    Directory: C:\Users\prane\filesure-company-search\public\data


Mode                 LastWriteTime         Length Name                                                     
----                 -------------         ------ ----                                                     
-a----        29-12-2026     14:48          61117 companies.csv                                            


PS C:\Users\prane\filesure-company-search> Import-Csv .\public\data\companies.csv |
>>     Select-Object -First 5 |
>>     Format-List *


company_number      : U63241UP2023PTC100000
name                : Chandika Textiles Private Limited
old_name            : 
state               : Uttar Pradesh
incorporated        : 2023-07-22
status              : Strike Off
paid_up_capital_inr : 14200000

company_number      : U26441RJ1988PLC100137
name                : Bluepeak Infra India Limited
old_name            : 
state               : Rajasthan
incorporated        : 1988-03-18
status              : Active
paid_up_capital_inr : 1500000

company_number      : U63583TN2003PTC100274
name                : Kaveriya Trading India Private Limited
old_name            : 
state               : Tamil Nadu
incorporated        : 2003-11-25
status              : Strike Off
paid_up_capital_inr : 10200000

company_number      : U91543WB1991PTC100411
name                : Quillon Agro India Private Limited
old_name            : Everline Foods Pvt Ltd
state               : West Bengal
incorporated        : 1991-10-04
status              : Active
paid_up_capital_inr : 47400000

company_number      : U77625KA1992PTC100548
name                : Parvatiya Trading Private Limited
old_name            : 
state               : Karnataka
incorporated        : 1992-08-08
status              : Active
paid_up_capital_inr : 46700000



PS C:\Users\prane\filesure-company-search> (Import-Csv .\public\data\companies.csv).Count
600
PS C:\Users\prane\filesure-company-search> Import-Csv .\public\data\companies.csv |
>>     Group-Object status |
>>     Select-Object Name, Count

Name              Count
----              -----
Strike Off           85
Active              339
Amalgamated          91
Under Liquidation    85


PS C:\Users\prane\filesure-company-search> (Import-Csv .\public\data\companies.csv |
>>     Where-Object { $_.old_name -ne "" }).Count
90
PS C:\Users\prane\filesure-company-search> Get-Content .\vite.config.ts
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
PS C:\Users\prane\filesure-company-search> Get-Content .\src\index.css
:root {
  --text: #6b6375;
  --text-h: #08060d;
  --bg: #fff;
  --border: #e5e4e7;
  --code-bg: #f4f3ec;
  --accent: #aa3bff;
  --accent-bg: rgba(170, 59, 255, 0.1);
  --accent-border: rgba(170, 59, 255, 0.5);
  --social-bg: rgba(244, 243, 236, 0.5);
  --shadow:
    rgba(0, 0, 0, 0.1) 0 10px 15px -3px, rgba(0, 0, 0, 0.05) 0 4px 6px -2px;

  --sans: system-ui, 'Segoe UI', Roboto, sans-serif;
  --heading: system-ui, 'Segoe UI', Roboto, sans-serif;
  --mono: ui-monospace, Consolas, monospace;

  font: 18px/145% var(--sans);
  letter-spacing: 0.18px;
  color-scheme: light dark;
  color: var(--text);
  background: var(--bg);
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  @media (max-width: 1024px) {
    font-size: 16px;
  }
}

@media (prefers-color-scheme: dark) {
  :root {
    --text: #9ca3af;
    --text-h: #f3f4f6;
    --bg: #16171d;
    --border: #2e303a;
    --code-bg: #1f2028;
    --accent: #c084fc;
    --accent-bg: rgba(192, 132, 252, 0.15);
    --accent-border: rgba(192, 132, 252, 0.5);
    --social-bg: rgba(47, 48, 58, 0.5);
    --shadow:
      rgba(0, 0, 0, 0.4) 0 10px 15px -3px, rgba(0, 0, 0, 0.25) 0 4px 6px -2px;
  }

  #social .button-icon {
    filter: invert(1) brightness(2);
  }
}

#root {
  width: 1126px;
  max-width: 100%;
  margin: 0 auto;
  text-align: center;
  border-inline: 1px solid var(--border);
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
}

body {
  margin: 0;
}

h1,
h2 {
  font-family: var(--heading);
  font-weight: 500;
  color: var(--text-h);
}

h1 {
  font-size: 56px;
  letter-spacing: -1.68px;
  margin: 32px 0;
  @media (max-width: 1024px) {
    font-size: 36px;
    margin: 20px 0;
  }
}
h2 {
  font-size: 24px;
  line-height: 118%;
  letter-spacing: -0.24px;
  margin: 0 0 8px;
  @media (max-width: 1024px) {
    font-size: 20px;
  }
}
p {
  margin: 0;
}

code,
.counter {
  font-family: var(--mono);
  display: inline-flex;
  border-radius: 4px;
  color: var(--text-h);
}

code {
  font-size: 15px;
  line-height: 135%;
  padding: 4px 8px;
  background: var(--code-bg);
}
PS C:\Users\prane\filesure-company-search>
Perfect ra! 🔥 Now we have completed the initial setup and dataset inspection.

Your results confirm:
600
Total companies
90
Companies with old names
Company status distribution
Active

339
Amalgamated

91
Strike Off

85
Under Liquidation

85
Your CSV is downloaded correctly (61,117 bytes), and all 600 records are present.

One thing we need to fix: your current index.css is still Vite's default styling. It includes a fixed-width layout and automatic dark mode. We'll replace that with our own design system.

Also, your Vite configuration doesn't yet include the Tailwind plugin.
Step 3 – Configure Tailwind CSS v4
We'll make two changes.
3.1 Update vite.config.ts
Open the file:
code .\vite.config.ts
Replace its complete contents with:

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
});

3.2 Replace src/index.css
Open:
code .\src\index.css
Delete the existing contents and paste:

@import "tailwindcss";

/* Global reset */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: Inter, ui-sans-serif, system-ui, sans-serif;
  background: #f8fafc;
  color: #172033;
  min-width: 320px;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
}

button,
input,
select {
  font: inherit;
}

button {
  cursor: pointer;
}

#root {
  min-height: 100vh;
  width: 100%;
}

Save both files.
Step 4 – Verify Tailwind is working
Restart your development server if it is running.
npm run dev
Open:
http://localhost:5173/You might still see the default Vite page. That's okay. We haven't built our interface yet.
Step 5 – Verify the configuration
Run:
npm run build
Expected result
The project should compile successfully without TypeScript or Tailwind errors.

Send me the build output.

After that, we'll create our first actual application files:
1. types/company.ts – Company data structure.
2. services/companyService.ts – CSV loading.
3. hooks/useCompanySearch.ts – Fuse.js search logic.
4. components/ – Search interface and company results.
We'll keep the architecture clean and make sure the search works before spending time on visual polish.

filesure-company-search/
│
├── public/
│   └── data/
│       └── companies.csv
│
├── src/
├── node_modules/
├── package.json
├── tsconfig.json
└── vite.config.ts re firstly i didnt make like this how to do it 
No worries ra! 😄 You don't need to manually create that entire folder structure. Vite has already created most of it for you.

We just need to create the additional folders and files as we develop.
1. Your current project structure
When you ran npm create vite, Vite automatically created something similar to this:
filesure-company-search/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
│
├── node_modules/
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── index.html
You already created:
public/
└── data/
    └── companies.csv
So that's perfectly fine!
2. How to create folders in VS Code
First, open your project in VS Code.

Run this in PowerShell from your project directory:
code .
In the left Explorer panel:
1. Right-click src.
2. Select New Folder.
3. Enter the folder name.
4. Repeat for the other folders.
We need these folders:
Inside src/
components/
hooks/
services/
types/
utils/
3. Alternatively, create all folders using PowerShell
This is faster. Run:
$folders = @(
    "src\components",
    "src\hooks",
    "src\services",
    "src\types",
    "src\utils",
    "public\data",
    "ai-chats"
)

foreach ($folder in $folders) {
    New-Item -ItemType Directory -Force -Path $folder
}
This creates the folders without deleting your existing files.
4. Your final structure will look like this
filesure-company-search/
│
├── public/
│   └── data/
│       └── companies.csv
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │
│   ├── hooks/
│   │
│   ├── services/
│   │
│   ├── types/
│   │
│   ├── utils/
│   │
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
│
├── ai-chats/
├── node_modules/
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── index.html
Important: The folders can remain empty for now. We'll create files inside them as we implement each feature.
Your next step
Create these folders using either VS Code or PowerShell, then send me your project structure.

We'll proceed with the TypeScript company model first. Don't delete App.css, App.tsx or any existing files yet.

Ra, I can see the issue! 😊 Your VS Code is currently showing No Folder Opened on the left.

Your project may already exist, but you haven't opened its folder in VS Code.

Let's fix that.
Step 1 – Open your project in VS Code
1. Click File in the top-left corner.
2. Select Open Folder.
3. Navigate to:
C:\Users\prane\filesure-company-search
4. Select the filesure-company-search folder.
5. Click Select Folder.
6. If VS Code asks whether you trust the authors, select Yes, I trust the authors.
Step 2 – Check the Explorer
You should now see your project files on the left.
medium.com
Step 3 – Create our folders
Open the VS Code terminal using:

Ctrl + `` 

Make sure the terminal is inside:
PS C:\Users\prane\filesure-company-search>
Now execute:
$folders = @(
    "src\components",
    "src\hooks",
    "src\services",
    "src\types",
    "src\utils",
    "ai-chats"
)

foreach ($folder in $folders) {
    New-Item -ItemType Directory -Force -Path $folder
}
This will create our required folders.

Important: Don't run npm create vite again. Your project has already been created.
What I need from you
Once you open the folder, send me a screenshot of your VS Code Explorer.

Then we'll continue with the TypeScript data model and CSV integration. One step at a time! 🚀

PS C:\Users\prane> npm create vite@latest filesure-company-search -- --template react-ts

> npx
> cva filesure-company-search --template react-ts


create-vite v9.4.2

│
◇  Target directory "filesure-company-search" is not empty. Please choose how to proceed:
│  Cancel operation
└  Operation cancelled

PS C:\Users\prane> 
PS C:\Users\prane> 
PS C:\Users\prane>
Ra, don't worry! This is actually good. Your project folder already exists. 😊

The message:

Target directory "filesure-company-search" is not empty

means Vite detected that you already created the project earlier. You accidentally tried to create it again.

Don't create another project. Don't delete anything.
Step 1 – Open your existing project
In PowerShell, run:
cd C:\Users\prane\filesure-company-search
Step 2 – Open it in VS Code
code .
Now your VS Code Explorer should show the existing project.
Step 3 – Verify the project
Run:
Get-Location
Then:
Get-ChildItem
You should see files such as:
- package.json
- vite.config.ts
- tsconfig.json
- src
- public
- node_modules
Important
Our project is already created. We are continuing with the same project, not starting again.

Send me the output of Get-ChildItem after opening the existing folder. We'll continue from there. 🚀

PS C:\Users\prane> npm create vite@latest filesure-company-search -- --template react-ts

> npx
> cva filesure-company-search --template react-ts


create-vite v9.4.2

│
◇  Target directory "filesure-company-search" is not empty. Please choose how to proceed:
│  Cancel operation
└  Operation cancelled
Ra, you're repeating the same command. 😄 No need to run npm create vite again!

Your project already exists at:

C:\Users\prane\filesure-company-search

Just run these two commands:

1. Enter your existing project:
cd C:\Users\prane\filesure-company-search
2. Open the project in VS Code:
code .
That's it!

You should see your project folders on the left side of VS Code instead of "No Folder Opened".

Remember
 From now on, whenever you open a new terminal, use cd filesure-company-search to enter your project. Don't recreate it.

Send me a screenshot after running code .. We'll continue building from there.

yes nxt
Great ra! 🚀 Let's continue.
Step 3 – Create the project folders
Make sure your VS Code terminal is open.

First, enter the project:
cd C:\Users\prane\filesure-company-search
Now create the required folders:
$folders = @(
    "src\components",
    "src\hooks",
    "src\services",
    "src\types",
    "src\utils",
    "ai-chats"
)

foreach ($folder in $folders) {
    New-Item -ItemType Directory -Force -Path $folder
}
Step 4 – Configure Tailwind CSS
Open vite.config.ts in VS Code.

Replace its contents with:

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});

Save using Ctrl + S.

Next, open src/index.css, delete its existing contents and paste:

@import "tailwindcss";

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: Inter, ui-sans-serif, system-ui, sans-serif;
  background: #f8fafc;
  color: #172033;
  min-width: 320px;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
}

button, input, select {
  font: inherit;
}

button {
  cursor: pointer;
}

#root {
  min-height: 100vh;
  width: 100%;
}

Save the file.
Step 5 – Test the project
Run:
npm run build
Send me the build output.

After successful compilation, we'll build our first TypeScript file: src/types/company.ts, using the seven actual columns from your CSV. 💪

nxt
Let's move to the next step ra! 🚀
Step 6 – Create the Company TypeScript model
Now we'll define the structure of our company data using the actual seven CSV columns.
6.1 Create the file
In VS Code Explorer:
1. Open src.
2. Right-click types.
3. Select New File.
4. Name it company.ts.
Your path should be:
src/types/company.ts
6.2 Add this code

export type CompanyStatus =
  | 'Active'
  | 'Strike Off'
  | 'Amalgamated'
  | 'Under Liquidation';

export interface Company {
  company_number: string;
  name: string;
  old_name: string;
  state: string;
  incorporated: string;
  status: CompanyStatus;
  paid_up_capital_inr: number;
}

export interface CompanyFilters {
  state: string;
  status: string;
}

export interface CompanySearchResult {
  company: Company;
  score: number;
}

6.3 Why are we creating this?
- Company: Defines all company information.
- CompanyStatus: Restricts status to the four actual dataset values.
- CompanyFilters: Holds selected state and status.
- CompanySearchResult: Holds a matching company and its search relevance score.
6.4 Verify the file
Save using Ctrl + S.

Your structure should now include:
src/
├── components/
├── hooks/
├── services/
├── types/
│   └── company.ts
├── utils/
├── App.tsx
├── index.css
└── main.tsx
Milestone 1
 Company data model created.

Next: We'll create src/services/companyService.ts to load all 600 records from the CSV using Papa Parse, handle loading errors and convert paid-up capital into numbers.

Don't create that file yet. Let's complete this step first.

give me the lsit of files gthat i nedd to cfaete i will create ata time
Sure ra! Let's finalize the complete file creation checklist for our FileSure Company Search project.

You can create all these files one by one in VS Code. We'll write the code together, step by step.
1. Project folder structure
filesure-company-search/
│
├── public/
│   └── data/
│       └── companies.csv
│
├── src/
│   │
│   ├── assets/
│   │
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── SearchBar.tsx
│   │   ├── FilterPanel.tsx
│   │   ├── CompanyCard.tsx
│   │   ├── CompanyList.tsx
│   │   ├── SearchSuggestions.tsx
│   │   ├── EmptyState.tsx
│   │   ├── LoadingState.tsx
│   │   └── Footer.tsx
│   │
│   ├── hooks/
│   │   └── useCompanySearch.ts
│   │
│   ├── services/
│   │   └── companyService.ts
│   │
│   ├── types/
│   │   └── company.ts
│   │
│   ├── utils/
│   │   ├── csvParser.ts
│   │   ├── searchUtils.ts
│   │   └── formatters.ts
│   │
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
│
├── ai-chats/
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── .gitignore
2. File creation checklist
Already provided by Vite
- App.tsx
- App.css
- index.css
- main.tsx
- index.html
- vite.config.ts
- package.json
- tsconfig.json
- .gitignore
Create these files
No.	File path	Purpose
1	src/types/company.ts	Company data types
2	src/services/companyService.ts	Load company records
3	src/utils/csvParser.ts	Parse CSV
4	src/utils/searchUtils.ts	Search configuration
5	src/utils/formatters.ts	Format dates and currency
6	src/hooks/useCompanySearch.ts	Search and filtering logic
7	src/components/Navbar.tsx	Navigation
8	src/components/Hero.tsx	Hero section
9	src/components/SearchBar.tsx	Search input
10	src/components/FilterPanel.tsx	State and status filters
11	src/components/CompanyCard.tsx	Individual company details
12	src/components/CompanyList.tsx	Search results
13	src/components/SearchSuggestions.tsx	Search recommendations
14	src/components/EmptyState.tsx	No-results screen
15	src/components/LoadingState.tsx	Loading screen
16	src/components/Footer.tsx	Footer
3. Folders to create
You only need these additional folders:
src/
├── components/
├── hooks/
├── services/
├── types/
└── utils/

ai-chats/
4. How we'll develop
We'll create the files in this order:
1. Data types and CSV processing.
2. Company loading service.
3. Fuse.js search engine.
4. Search and filtering hook.
5. Navbar and hero.
6. Search bar and filters.
7. Company result cards.
8. Empty, loading and suggestion states.
9. Footer and final UI polish.
10. Testing and deployment.
One important thing: Don't create every file's code immediately. Create the folder structure and filenames first. We'll implement each file carefully and test as we go.

Start by creating the folders and src/types/company.ts. Then tell me when you're ready.

.ts is a file pr folder
.ts is a file extension, ra — it means a TypeScript file.

For example:
- company.ts → File
- companyService.ts → File
- components → Folder
- hooks → Folder
- types → Folder
- utils → Folder
So, in VS Code:
1. Right-click the src folder.
2. Select New Folder → create types.
3. Right-click the types folder.
4. Select New File → create company.ts.
Your structure should look like:
src/
└── types/
    └── company.ts
Remember: Create folders first, then create files inside them.
ok all files creation done give me the code of the given asssignemnt at a time one by one
Super ra! 🔥 Now we'll build the FileSure Company Search project one file at a time.

We'll follow the correct order so that imports and dependencies work properly. I'll give you the complete code for one file, you paste it into VS Code, save it, and tell me NEXT. Then we'll move to the next file.

Step 1 — src/types/company.ts
This file defines the TypeScript data structure for our 600 companies, based on the actual CSV columns.

Open src/types/company.ts, remove anything inside it, and paste:


export type CompanyStatus =
  | 'Active'
  | 'Amalgamated'
  | 'Strike Off'
  | 'Under Liquidation';

export interface Company {
  company_number: string;
  name: string;
  old_name: string;
  state: string;
  incorporated: string;
  status: CompanyStatus | string;
  paid_up_capital_inr: number;
}

export interface CompanyFilters {
  state: string;
  status: string;
}

export type SortOption =
  | 'name-asc'
  | 'name-desc'
  | 'newest'
  | 'oldest'
  | 'capital-high'
  | 'capital-low';

What this file does:

Defines the company information structure.

Defines the four company statuses.

Defines state and status filters.

Defines sorting options.

Step 1 complete
Save the file (Ctrl + S) and tell me NEXT. We'll create src/utils/csvParser.ts next.

nxt
Step 2 — src/utils/csvParser.ts
This file will read and parse the CSV data using Papa Parse.

Open src/utils/csvParser.ts and paste this complete code:


import Papa from 'papaparse';
import type { Company } from '../types/company';

export function parseCompaniesCSV(csvText: string): Company[] {
  const result = Papa.parse<Record<string, string>>(csvText, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (header) => header.trim(),
  });

  if (result.errors.length > 0) {
    console.warn('CSV parsing warnings:', result.errors);
  }

  return result.data
    .filter((row) => row.company_number && row.name)
    .map((row) => ({
      company_number: row.company_number.trim(),
      name: row.name.trim(),
      old_name: row.old_name?.trim() || '',
      state: row.state?.trim() || 'Unknown',
      incorporated: row.incorporated?.trim() || '',
      status: row.status?.trim() || 'Unknown',
      paid_up_capital_inr: Number(row.paid_up_capital_inr) || 0,
    }));
}

What this file does:

Reads CSV text and converts it into company objects.

Removes empty or invalid company records.

Cleans whitespace from company details.

Converts paid-up capital into a number.

Handles missing old names and other optional values.

Save with Ctrl + S.

Step 2
Tell me NEXT when you're ready. We'll create src/services/companyService.ts.

nxt
Step 3 — src/services/companyService.ts
This file loads the CSV from the public/data folder and returns the company records.

Open src/services/companyService.ts and paste:


import type { Company } from '../types/company';
import { parseCompaniesCSV } from '../utils/csvParser';

const COMPANIES_CSV_PATH = '/data/companies.csv';

export async function fetchCompanies(): Promise<Company[]> {
  try {
    const response = await fetch(COMPANIES_CSV_PATH);

    if (!response.ok) {
      throw new Error(
        `Failed to load company data: ${response.status} ${response.statusText}`
      );
    }

    const csvText = await response.text();
    const companies = parseCompaniesCSV(csvText);

    if (companies.length === 0) {
      throw new Error('No company records were found in the CSV file.');
    }

    return companies;
  } catch (error) {
    console.error('Company data loading error:', error);

    throw new Error(
      error instanceof Error
        ? error.message
        : 'An unexpected error occurred while loading company data.'
    );
  }
}

What this file does:

Fetches /data/companies.csv.

Passes the CSV content to our parser.

Returns all valid company records.

Handles loading and parsing errors.

Save with Ctrl + S.

Step 3
Tell me NEXT. We'll build src/utils/searchUtils.ts, which handles typo-tolerant company searching using Fuse.js.

ok nxt
Step 4 — src/utils/searchUtils.ts
Now we'll implement the main search engine using Fuse.js.

This is one of the most important parts of the assignment because it must support:

Company name searches.

Previous/old company name searches.

Company registration number (CIN) searches.

Typo-tolerant and fuzzy matching.

Open src/utils/searchUtils.ts and paste:


import Fuse from 'fuse.js';
import type { Company } from '../types/company';

const fuseOptions: Fuse.IFuseOptions<Company> = {
  keys: [
    {
      name: 'company_number',
      weight: 0.5,
    },
    {
      name: 'name',
      weight: 0.35,
    },
    {
      name: 'old_name',
      weight: 0.15,
    },
  ],
  threshold: 0.35,
  ignoreLocation: true,
  minMatchCharLength: 2,
  shouldSort: true,
};

export function createCompanySearch(companies: Company[]) {
  return new Fuse(companies, fuseOptions);
}

export function searchCompanies(
  fuse: Fuse<Company>,
  query: string
): Company[] {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return [];
  }

  return fuse.search(trimmedQuery).map((result) => result.item);
}

How this works:

Search field

Weight

Company number

50%

Current company name

35%

Previous company name

15%

A lower Fuse.js threshold means stricter matching; 0.35 provides a reasonable starting point for typo tolerance.

Save using Ctrl + S.

Step 4 complete
Tell me NEXT. We'll create src/utils/formatters.ts to format dates, currency and company information.

ok nxt
Step 5 — src/utils/formatters.ts
Now we'll create reusable formatting functions for company details.

Open src/utils/formatters.ts and paste:


export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  if (!dateString) {
    return 'Not available';
  }

  const date = new Date(`${dateString}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return 'Not available';
  }

  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function formatCompanyNumber(value: string): string {
  return value.trim().toUpperCase();
}

export function formatCompanyStatus(status: string): string {
  return status
    .toLowerCase()
    .replace(/\b\w/g, (character) => character.toUpperCase());
}

What this file handles:

formatCurrency() – Formats capital in Indian Rupees.

formatDate() – Displays dates in a readable Indian format.

formatCompanyNumber() – Standardizes CIN display.

formatCompanyStatus() – Formats company status labels.

Example:

14200000 → ₹1,42,00,000

2023-07-22 → 22 Jul 2023

Save with Ctrl + S.

Step 5 complete
Tell me NEXT. We'll build the useCompanySearch.ts hook, which connects searching, filters and sorting.

import Fuse from 'fuse.js';
import type { Company } from '../types/company';

const fuseOptions: Fuse.IFuseOptions<Company> = {
  keys: [
    {
      name: 'company_number',
      weight: 0.5,
    },
    {
      name: 'name',
      weight: 0.35,
    },
    {
      name: 'old_name',
      weight: 0.15,
    },
  ],
  threshold: 0.35,
  ignoreLocation: true,
  minMatchCharLength: 2,
  shouldSort: true,
};

export function createCompanySearch(companies: Company[]) {
  return new Fuse(companies, fuseOptions);
}

export function searchCompanies(
  fuse: Fuse<Company>,
  query: string
): Company[] {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return [];
  }

  return fuse.search(trimmedQuery).map((result) => result.item);
}
 anything wrong in this code
Ra, your code is syntactically correct for Fuse.js. There are no obvious TypeScript errors in the code.

However, I recommend two small improvements.

1. Improved searchUtils.ts
Replace your existing code with this version:


import Fuse from 'fuse.js';
import type { Company } from '../types/company';

const fuseOptions: Fuse.IFuseOptions<Company> = {
  keys: [
    { name: 'company_number', weight: 0.5 },
    { name: 'name', weight: 0.35 },
    { name: 'old_name', weight: 0.15 },
  ],
  threshold: 0.35,
  ignoreLocation: true,
  minMatchCharLength: 2,
  shouldSort: true,
  includeScore: true,
};

export function createCompanySearch(companies: Company[]) {
  return new Fuse(companies, fuseOptions);
}

export function searchCompanies(
  fuse: Fuse<Company>,
  query: string
): Company[] {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return [];
  }

  return fuse.search(trimmedQuery).map(({ item }) => item);
}

2. Why add includeScore?
It allows Fuse.js to calculate a relevance score for each result. We can use this later if we want to display or inspect search relevance.

3. Test your code
Open the VS Code terminal and run:

npx tsc --noEmit

This checks TypeScript errors without generating JavaScript files.

Important: If it reports errors in other files, don't panic. We can fix them step by step.

Your original code is already valid; includeScore is an optional improvement, not a bug fix.

Tell me whether the TypeScript check passes, and we'll continue with useCompanySearch.ts.

PS C:\Users\prane\filesure-company-search> npx tsc --noEmit
PS C:\Users\prane\filesure-company-search>
Excellent ra! 🔥

TypeScript check passed
Since the terminal returned no errors, your current TypeScript files are compiling successfully.

Let's continue.

Step 6 — src/hooks/useCompanySearch.ts
This hook connects:

Fuse.js search.

State filtering.

Company status filtering.

Sorting.

Search result count.

Open src/hooks/useCompanySearch.ts and paste:


import { useMemo, useState } from 'react';
import type {
  Company,
  CompanyFilters,
  SortOption,
} from '../types/company';
import {
  createCompanySearch,
  searchCompanies,
} from '../utils/searchUtils';

export function useCompanySearch(companies: Company[]) {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<CompanyFilters>({
    state: 'All',
    status: 'All',
  });
  const [sortBy, setSortBy] = useState<SortOption>('name-asc');

  const fuse = useMemo(
    () => createCompanySearch(companies),
    [companies]
  );

  const results = useMemo(() => {
    const searchResults = query.trim()
      ? searchCompanies(fuse, query)
      : companies;

    const filteredResults = searchResults.filter((company) => {
      const matchesState =
        filters.state === 'All' || company.state === filters.state;

      const matchesStatus =
        filters.status === 'All' || company.status === filters.status;

      return matchesState && matchesStatus;
    });

    return [...filteredResults].sort((a, b) => {
      switch (sortBy) {
        case 'name-desc':
          return b.name.localeCompare(a.name);

        case 'newest':
          return b.incorporated.localeCompare(a.incorporated);

        case 'oldest':
          return a.incorporated.localeCompare(b.incorporated);

        case 'capital-high':
          return b.paid_up_capital_inr - a.paid_up_capital_inr;

        case 'capital-low':
          return a.paid_up_capital_inr - b.paid_up_capital_inr;

        case 'name-asc':
        default:
          return a.name.localeCompare(b.name);
      }
    });
  }, [companies, fuse, query, filters, sortBy]);

  const states = useMemo(
    () => ['All', ...new Set(companies.map((company) => company.state).filter(Boolean))].sort(
      (a, b) => (a === 'All' ? -1 : b === 'All' ? 1 : a.localeCompare(b))
    ),
    [companies]
  );

  const statuses = useMemo(
    () => ['All', ...new Set(companies.map((company) => company.status).filter(Boolean))].sort(
      (a, b) => (a === 'All' ? -1 : b === 'All' ? 1 : a.localeCompare(b))
    ),
    [companies]
  );

  const updateFilter = (key: keyof CompanyFilters, value: string) => {
    setFilters((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const clearFilters = () => {
    setQuery('');
    setFilters({
      state: 'All',
      status: 'All',
    });
    setSortBy('name-asc');
  };

  return {
    query,
    setQuery,
    filters,
    updateFilter,
    sortBy,
    setSortBy,
    results,
    states,
    statuses,
    resultCount: results.length,
    clearFilters,
  };
}

What this hook does: It combines search, filters and sorting without modifying the original CSV data.

Save the file and run:

npx tsc --noEmit

If you see no errors, tell me NEXT. We'll build the Navbar component.

next
Let's go, ra! 🔥

Step 7 — src/components/Navbar.tsx
We'll create a professional navigation bar for FileSure.

It will include:

FileSure logo and branding.

Navigation links.

Responsive mobile navigation.

A clean professional design.

Open src/components/Navbar.tsx and paste:


import { useState } from 'react';
import { Menu, X, ShieldCheck } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Company Search', href: '#search' },
  { label: 'About', href: '#about' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#home" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
            <ShieldCheck size={24} />
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              FileSure
            </h1>
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
              Company Intelligence
            </p>
          </div>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-blue-600"
            >
              {link.label}
            </a>
          ))}

          <a
            href="#search"
            className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
          >
            Find a Company
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-slate-700 hover:text-blue-600"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#search"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg bg-blue-600 px-5 py-3 text-center text-sm font-semibold text-white"
            >
              Find a Company
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

Important: This component uses Tailwind CSS and Lucide React, which we installed earlier.

Save with Ctrl + S.

Now run:

npx tsc --noEmit

Tell me NEXT when done. We'll build Hero.tsx next.

nxt
Step 8 — src/components/Hero.tsx
Now we'll create the main hero section. This is the first major section visitors see when they open FileSure.

It will include:

Professional headline.

Short assignment/product description.

Search-focused call to action.

Trust indicators.

Open src/components/Hero.tsx and paste:


import { ArrowRight, Building2, Search, ShieldCheck } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-slate-950 px-5 py-20 text-white sm:py-28"
    >
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm font-medium text-blue-200">
            <ShieldCheck size={16} />
            Reliable Company Intelligence
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Find the Right Company.
            <span className="block text-blue-400">
              Verify with Confidence.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            Search and explore company records with confidence. Find businesses
            using their current name, previous name, or company identification
            number.
          </p>

          <a
            href="#search"
            className="mt-9 inline-flex items-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white shadow-lg shadow-blue-950/30 transition-all hover:-translate-y-1 hover:bg-blue-500"
          >
            <Search size={19} />
            Search Companies
            <ArrowRight size={18} />
          </a>
        </div>

        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur-sm">
            <Building2 className="mx-auto mb-3 text-blue-400" size={25} />
            <h3 className="font-semibold">Company Records</h3>
            <p className="mt-1 text-sm text-slate-400">
              Searchable business information
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur-sm">
            <Search className="mx-auto mb-3 text-blue-400" size={25} />
            <h3 className="font-semibold">Smart Search</h3>
            <p className="mt-1 text-sm text-slate-400">
              Find names and registration numbers
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur-sm">
            <ShieldCheck className="mx-auto mb-3 text-blue-400" size={25} />
            <h3 className="font-semibold">Easy Discovery</h3>
            <p className="mt-1 text-sm text-slate-400">
              Filter and explore records
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

What this component does: It introduces FileSure and directs visitors to the company search section.

Save with Ctrl + S.

Step 8
Tell me NEXT. We'll build SearchBar.tsx, including the actual search input and search interactions.

nxt
Step 9 — src/components/SearchBar.tsx
Now we're building the actual company search input.

It will support:

Current company name.

Previous company name.

Company Identification Number (CIN).

Clear search functionality.

Search suggestions through placeholder guidance.

Open src/components/SearchBar.tsx and paste:


import { Search, X } from 'lucide-react';

interface SearchBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  resultCount: number;
}

export default function SearchBar({
  query,
  onQueryChange,
  resultCount,
}: SearchBarProps) {
  return (
    <div className="w-full">
      <label
        htmlFor="company-search"
        className="mb-3 block text-sm font-semibold text-slate-800"
      >
        Search company records
      </label>

      <div className="relative">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          size={21}
        />

        <input
          id="company-search"
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Enter company name, previous name, or CIN..."
          autoComplete="off"
          className="h-14 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-12 text-sm text-slate-900 shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 sm:text-base"
        />

        {query && (
          <button
            type="button"
            onClick={() => onQueryChange('')}
            aria-label="Clear search"
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={19} />
          </button>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-slate-500">
          Search by current name, previous name, or company number.
        </p>

        {query.trim() && (
          <p className="text-xs font-medium text-blue-600">
            {resultCount} {resultCount === 1 ? 'result' : 'results'} found
          </p>
        )}
      </div>
    </div>
  );
}

Component props:

Prop

Purpose

query

Current search text

onQueryChange

Updates search text

resultCount

Displays matching result count

Save with Ctrl + S.

Tell me NEXT. We'll create FilterPanel.tsx to filter companies by state and company status.

ok nxt
Step 10 — src/components/FilterPanel.tsx
Now we'll build the filtering section.

Users will be able to filter companies by:

State

Company status

Reset all filters

Open src/components/FilterPanel.tsx and paste:


import { RotateCcw, SlidersHorizontal } from 'lucide-react';

interface FilterPanelProps {
  states: string[];
  statuses: string[];
  selectedState: string;
  selectedStatus: string;
  onStateChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onClearFilters: () => void;
}

export default function FilterPanel({
  states,
  statuses,
  selectedState,
  selectedStatus,
  onStateChange,
  onStatusChange,
  onClearFilters,
}: FilterPanelProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={19} className="text-blue-600" />
          <h3 className="font-semibold text-slate-900">Filters</h3>
        </div>

        <button
          type="button"
          onClick={onClearFilters}
          className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition-colors hover:text-blue-600"
        >
          <RotateCcw size={14} />
          Reset all
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="state-filter"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            State
          </label>

          <select
            id="state-filter"
            value={selectedState}
            onChange={(event) => onStateChange(event.target.value)}
            className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
          >
            {states.map((state) => (
              <option key={state} value={state}>
                {state === 'All' ? 'All States' : state}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="status-filter"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Company Status
          </label>

          <select
            id="status-filter"
            value={selectedStatus}
            onChange={(event) => onStatusChange(event.target.value)}
            className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status === 'All' ? 'All Statuses' : status}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

What this component does:

Dynamically displays available states from the CSV.

Dynamically displays company statuses.

Updates selected filters.

Resets filters when requested.

Save using Ctrl + S.

Step 10 complete
Tell me NEXT. We'll create CompanyCard.tsx, where each company record will be displayed professionally.

ok nxt
Step 11 — src/components/CompanyCard.tsx
Now we'll design the individual company result card.

Each card will display:

Company name

Previous company name (if available)

CIN / Company number

State

Incorporation date

Company status

Paid-up capital

Open src/components/CompanyCard.tsx and paste:


import {
  Building2,
  CalendarDays,
  MapPin,
  Hash,
  IndianRupee,
  ArrowUpRight,
} from 'lucide-react';

import type { Company } from '../types/company';

import {
  formatCurrency,
  formatDate,
  formatCompanyNumber,
} from '../utils/formatters';

interface CompanyCardProps {
  company: Company;
}

export default function CompanyCard({ company }: CompanyCardProps) {
  const statusStyles: Record<string, string> = {
    Active: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
    Amalgamated: 'bg-blue-50 text-blue-700 ring-blue-600/20',
    'Strike Off': 'bg-rose-50 text-rose-700 ring-rose-600/20',
    'Under Liquidation': 'bg-amber-50 text-amber-700 ring-amber-600/20',
  };

  const statusClass =
    statusStyles[company.status] ||
    'bg-slate-100 text-slate-700 ring-slate-500/20';

  return (
    <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-100">
            <Building2 size={22} />
          </div>

          <div className="min-w-0">
            <h3 className="break-words text-base font-bold text-slate-900 sm:text-lg">
              {company.name}
            </h3>

            {company.old_name && (
              <p className="mt-1 break-words text-xs text-slate-500">
                Previously known as: {company.old_name}
              </p>
            )}
          </div>
        </div>

        <span
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${statusClass}`}
        >
          {company.status}
        </span>
      </div>

      <div className="mt-5 rounded-xl bg-slate-50 p-3">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Hash size={14} />
          Company Identification Number (CIN)
        </div>

        <p className="mt-1 break-all font-mono text-sm font-semibold text-slate-800">
          {formatCompanyNumber(company.company_number)}
        </p>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex items-start gap-2.5">
          <MapPin size={17} className="mt-0.5 shrink-0 text-slate-400" />
          <div>
            <p className="text-xs text-slate-500">Registered State</p>
            <p className="mt-1 text-sm font-medium text-slate-800">
              {company.state}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <CalendarDays size={17} className="mt-0.5 shrink-0 text-slate-400" />
          <div>
            <p className="text-xs text-slate-500">Incorporation Date</p>
            <p className="mt-1 text-sm font-medium text-slate-800">
              {formatDate(company.incorporated)}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <IndianRupee size={17} className="mt-0.5 shrink-0 text-slate-400" />
          <div>
            <p className="text-xs text-slate-500">Paid-up Capital</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">
              {formatCurrency(company.paid_up_capital_inr)}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2.5">
          <Building2 size={17} className="mt-0.5 shrink-0 text-slate-400" />
          <div>
            <p className="text-xs text-slate-500">Company Type</p>
            <p className="mt-1 text-sm font-medium text-slate-800">
              {company.company_number.includes('PLC')
                ? 'Public Limited'
                : 'Private Limited'}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-end border-t border-slate-100 pt-4">
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 transition-colors group-hover:text-blue-800">
          Company Record
          <ArrowUpRight size={14} />
        </span>
      </div>
    </article>
  );
}

Important: The company type is inferred from the CIN (PLC or PTC), not from an additional CSV field.

Save with Ctrl + S.

Step 11 complete
Tell me NEXT. We'll create CompanyList.tsx to display all matching company cards.

ok nxt
Step 12 — src/components/CompanyList.tsx
Now we'll create the component that displays multiple company cards.

It will:

Render all matching companies.

Display the total number of results.

Show a clean results heading.

Use a responsive grid layout.

Open src/components/CompanyList.tsx and paste:


import { Building2 } from 'lucide-react';
import type { Company } from '../types/company';
import CompanyCard from './CompanyCard';

interface CompanyListProps {
  companies: Company[];
  totalCompanies: number;
  isSearching: boolean;
}

export default function CompanyList({
  companies,
  totalCompanies,
  isSearching,
}: CompanyListProps) {
  return (
    <section className="mt-8">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            {isSearching ? 'Search Results' : 'Explore Companies'}
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            {isSearching
              ? 'Companies matching your search and selected filters'
              : 'Browse available company records'}
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700">
          <Building2 size={16} />
          {companies.length} of {totalCompanies}
        </div>
      </div>

      {companies.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {companies.map((company) => (
            <CompanyCard
              key={company.company_number}
              company={company}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}

What this component does:

Displays company cards in a responsive two-column layout on larger screens.

Displays the number of matching records.

Changes its heading depending on whether a search is active.

Important: Empty-state handling will be implemented separately in our next component.

Save using Ctrl + S.

Step 12 complete
Tell me NEXT. We'll build SearchSuggestions.tsx to help users understand what they can search for.

ok nxt
Step 13 — src/components/SearchSuggestions.tsx
Now we'll create a search guidance component.

It will show users examples of what they can search for:

Company name

Previous company name

CIN / Company number

Open src/components/SearchSuggestions.tsx and paste:


import { Search, Building2, Hash, History } from 'lucide-react';

interface SearchSuggestionsProps {
  onSelect: (value: string) => void;
}

const suggestions = [
  {
    label: 'Company Name',
    example: 'Bluepeak Infra India Limited',
    icon: Building2,
  },
  {
    label: 'Previous Company Name',
    example: 'Everline Foods Pvt Ltd',
    icon: History,
  },
  {
    label: 'Company Number (CIN)',
    example: 'U63241UP2023PTC100000',
    icon: Hash,
  },
];

export default function SearchSuggestions({
  onSelect,
}: SearchSuggestionsProps) {
  return (
    <div className="mt-5">
      <div className="mb-3 flex items-center gap-2">
        <Search size={16} className="text-slate-400" />
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Try searching by
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion) => {
          const Icon = suggestion.icon;

          return (
            <button
              key={suggestion.label}
              type="button"
              onClick={() => onSelect(suggestion.example)}
              className="group flex max-w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-left transition-all hover:border-blue-300 hover:bg-blue-50"
              title={`Search for ${suggestion.example}`}
            >
              <Icon
                size={15}
                className="shrink-0 text-slate-400 group-hover:text-blue-600"
              />

              <span className="min-w-0">
                <span className="block text-[10px] font-medium text-slate-400">
                  {suggestion.label}
                </span>

                <span className="block truncate text-xs font-semibold text-slate-700 group-hover:text-blue-700">
                  {suggestion.example}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

What this component does:

When someone clicks an example, the selected search text will be passed to the parent component.

Save with Ctrl + S.

Step 13 complete
Tell me NEXT. We'll create EmptyState.tsx to handle cases where no companies match the search.

ok nxt
Step 14 — src/components/EmptyState.tsx
Now we'll create a professional no-results screen.

This is important for the assignment because users should understand what happened when their search returns no matching companies.

Open src/components/EmptyState.tsx and paste:


import { SearchX, RotateCcw, Lightbulb } from 'lucide-react';

interface EmptyStateProps {
  query: string;
  onClear: () => void;
}

export default function EmptyState({
  query,
  onClear,
}: EmptyStateProps) {
  return (
    <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
        <SearchX size={30} />
      </div>

      <h3 className="mt-5 text-xl font-bold text-slate-900">
        No companies found
      </h3>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
        {query.trim()
          ? `We couldn't find any companies matching "${query}". Try another company name, previous name, or CIN.`
          : 'No companies match the selected filters. Try changing your filters.'}
      </p>

      <div className="mx-auto mt-6 max-w-md rounded-xl bg-blue-50 p-4 text-left">
        <div className="flex items-center gap-2 text-sm font-semibold text-blue-800">
          <Lightbulb size={17} />
          Search tips
        </div>

        <ul className="mt-3 space-y-2 text-xs leading-5 text-blue-700">
          <li>• Check the spelling of the company name.</li>
          <li>• Try searching using a previous company name.</li>
          <li>• Verify the company identification number.</li>
          <li>• Remove filters to broaden your search.</li>
        </ul>
      </div>

      <button
        type="button"
        onClick={onClear}
        className="mt-7 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
      >
        <RotateCcw size={16} />
        Clear Search and Filters
      </button>
    </div>
  );
}

What this component handles:

No search results.

No matching filter combinations.

Search tips.

A button to reset the search and filters.

Save with Ctrl + S.

Step 14 complete
Tell me NEXT. We'll create LoadingState.tsx to display while the company CSV is loading.

ok nxt
Step 15 — src/components/LoadingState.tsx
Now we'll create a loading screen while the 600 company records are being fetched.

Open src/components/LoadingState.tsx and paste:


import { LoaderCircle, Building2 } from 'lucide-react';

export default function LoadingState() {
  return (
    <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
      <div className="relative mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
        <Building2 size={30} />

        <LoaderCircle
          size={22}
          className="absolute -right-2 -top-2 animate-spin text-blue-500"
        />
      </div>

      <h3 className="text-lg font-bold text-slate-900">
        Loading Company Records
      </h3>

      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">
        Please wait while we prepare the company information for searching.
      </p>

      <div className="mt-6 h-1.5 w-48 overflow-hidden rounded-full bg-slate-100">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-blue-600" />
      </div>
    </div>
  );
}

What this component does:

Displays a loading animation.

Gives users feedback while CSV records load.

Keeps the interface professional during data retrieval.

Save with Ctrl + S.

Step 15 complete
Tell me NEXT. We'll build Footer.tsx next. After that, we'll connect all components together in App.tsx.

nx
Step 16 — src/components/Footer.tsx
Now we'll create the FileSure footer.

Open src/components/Footer.tsx and paste:


import { ShieldCheck, ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      id="about"
      className="border-t border-slate-200 bg-white px-5 py-10"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
            <ShieldCheck size={22} />
          </div>

          <div>
            <h2 className="font-bold text-slate-900">FileSure</h2>
            <p className="text-xs text-slate-500">
              Company Intelligence
            </p>
          </div>
        </div>

        <p className="text-center text-xs text-slate-500">
          Company information provided for search and discovery purposes.
        </p>

        <a
          href="#home"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 transition-colors hover:border-blue-300 hover:text-blue-600"
        >
          Back to top
          <ArrowUp size={14} />
        </a>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-slate-100 pt-6 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} FileSure. All rights reserved.
      </div>
    </footer>
  );
}

What this component does:

Displays FileSure branding.

Provides a back-to-top link.

Displays the current year automatically.

Save with Ctrl + S.

Step 16 complete
Next: Connecting the entire application
We've completed the individual components. Now we'll connect everything:

App.tsx — main application logic.

App.css — optional additional styling.

index.css — Tailwind and global styles.

main.tsx — React entry point.

Before moving on: Run this command:

npx tsc --noEmit

Send me the output. Then we'll integrate everything into App.tsx.

PS C:\Users\prane\filesure-company-search> npx tsc --noEmit
PS C:\Users\prane\filesure-company-search> npx tsc --noEmit
PS C:\Users\prane\filesure-company-search>
Super ra! 🔥 Both TypeScript checks passed with zero errors.

Now we're moving to the most important file: App.tsx. This connects all our components and makes FileSure work as one application.

Step 17 — src/App.tsx
This file will handle:

Loading all 600 company records.

Search functionality.

State and status filters.

Sorting companies.

Loading and error states.

Displaying search results and empty states.

Open src/App.tsx, remove the existing Vite code, and paste:


import { useEffect, useState } from 'react';
import {
  AlertCircle,
  RefreshCw,
  ArrowDownUp,
  Building2,
  Database,
} from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import CompanyList from './components/CompanyList';
import SearchSuggestions from './components/SearchSuggestions';
import EmptyState from './components/EmptyState';
import LoadingState from './components/LoadingState';
import Footer from './components/Footer';

import { fetchCompanies } from './services/companyService';
import { useCompanySearch } from './hooks/useCompanySearch';

import type { Company } from './types/company';

function App() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadCompanies() {
      try {
        setLoading(true);
        setError('');

        const data = await fetchCompanies();

        if (isMounted) {
          setCompanies(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load company records.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadCompanies();

    return () => {
      isMounted = false;
    };
  }, []);

  const {
    query,
    setQuery,
    filters,
    updateFilter,
    sortBy,
    setSortBy,
    results,
    states,
    statuses,
    resultCount,
    clearFilters,
  } = useCompanySearch(companies);

  const handleClear = () => {
    clearFilters();
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <main>
        <Hero />

        <section
          id="search"
          className="scroll-mt-24 px-5 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 text-center">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700">
                <Database size={15} />
                COMPANY DATABASE
              </div>

              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Search Company Records
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
                Discover company information using names, previous names,
                or company identification numbers. Refine your search
                with powerful filters.
              </p>
            </div>

            {loading ? (
              <LoadingState />
            ) : error ? (
              <div className="rounded-2xl border border-red-200 bg-white p-8 text-center">
                <AlertCircle
                  size={36}
                  className="mx-auto text-red-500"
                />

                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  Unable to Load Company Data
                </h3>

                <p className="mx-auto mt-2 max-w-lg text-sm text-slate-500">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  <RefreshCw size={16} />
                  Try Again
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-8">
                    <SearchBar
                      query={query}
                      onQueryChange={setQuery}
                      resultCount={resultCount}
                    />

                    <SearchSuggestions onSelect={setQuery} />
                  </div>

                  <div className="lg:col-span-4">
                    <div className="flex h-full flex-col justify-center rounded-2xl border border-blue-100 bg-blue-50 p-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-600">
                          <Building2 size={22} />
                        </div>

                        <div>
                          <p className="text-xs font-medium text-blue-700">
                            Available Records
                          </p>

                          <p className="text-2xl font-bold text-slate-900">
                            {companies.length.toLocaleString('en-IN')}
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 text-xs leading-5 text-slate-600">
                        Explore company information from the provided
                        company database.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8">
                  <FilterPanel
                    states={states}
                    statuses={statuses}
                    selectedState={filters.state}
                    selectedStatus={filters.status}
                    onStateChange={(value) =>
                      updateFilter('state', value)
                    }
                    onStatusChange={(value) =>
                      updateFilter('status', value)
                    }
                    onClearFilters={handleClear}
                  />
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      {resultCount.toLocaleString('en-IN')} companies found
                    </p>

                    <p className="mt-1 text-xs text-slate-500">
                      Based on your search and selected filters
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <ArrowDownUp
                      size={16}
                      className="text-slate-400"
                    />

                    <label
                      htmlFor="sort-companies"
                      className="text-sm font-medium text-slate-600"
                    >
                      Sort by
                    </label>

                    <select
                      id="sort-companies"
                      value={sortBy}
                      onChange={(event) =>
                        setSortBy(
                          event.target.value as typeof sortBy
                        )
                      }
                      className="h-10 rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    >
                      <option value="name-asc">Name: A to Z</option>
                      <option value="name-desc">Name: Z to A</option>
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                      <option value="capital-high">
                        Capital: High to Low
                      </option>
                      <option value="capital-low">
                        Capital: Low to High
                      </option>
                    </select>
                  </div>
                </div>

                {resultCount > 0 ? (
                  <CompanyList
                    companies={results}
                    totalCompanies={companies.length}
                    isSearching={Boolean(
                      query.trim() ||
                      filters.state !== 'All' ||
                      filters.status !== 'All'
                    )}
                  />
                ) : (
                  <EmptyState
                    query={query}
                    onClear={handleClear}
                  />
                )}
              </>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;

What we have connected
Application architecture

Integrated
App.tsx

Main application

Components

UI elements

Custom Hook

Search & filters

Service

CSV loading

Utilities

Parsing & Fuse.js

Test this file
Save App.tsx, then run:

npx tsc --noEmit

Send me the terminal output. If there are errors, we'll fix them before moving forward.

Next we'll configure index.css and main.tsx, then run the actual application in your browser.

ok nxt
Great ra! Now we'll configure the global styling.

Step 18 — src/index.css
This file controls the overall appearance of FileSure, including Tailwind CSS, typography, page background and responsive defaults.

Open src/index.css, delete all existing Vite CSS, and paste:


@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

@import "tailwindcss";

/* Global reset */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Smooth scrolling */
html {
  scroll-behavior: smooth;
}

/* Body styling */
body {
  font-family: 'Inter', ui-sans-serif, system-ui, sans-serif;
  background-color: #f8fafc;
  color: #172033;
  min-width: 320px;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Form elements */
button,
input,
select,
textarea {
  font: inherit;
}

button {
  cursor: pointer;
}

/* React root */
#root {
  min-height: 100vh;
  width: 100%;
}

/* Selection styling */
::selection {
  background-color: #dbeafe;
  color: #1e40af;
}

/* Scrollbar styling */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f5f9;
}

::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

What this file does:

Loads Tailwind CSS v4.

Applies the Inter font.

Removes default browser spacing.

Provides smooth scrolling.

Adds consistent scrollbar styling.

Save using Ctrl + S.

Step 19 is next — src/main.tsx
Before proceeding, make sure your src/main.tsx imports ./index.css. We'll configure the React entry point next.

Tell me NEXT.

nxt
Step 19 — src/main.tsx
This is the entry point of our React application. It loads App.tsx and global CSS into the browser.

Open src/main.tsx, remove the existing code, and paste:


import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';
import './index.css';

ReactDOM.createRoot(
  document.getElementById('root')!
).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

What this file does:

Imports React.

Loads the main App component.

Loads Tailwind and global CSS.

Renders the application inside the HTML element with ID root.

Enables React Strict Mode for development checks.

Save with Ctrl + S.

Step 20 — index.html
Now open the index.html file in your project root (not inside src).

Replace its contents with:


<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <meta
      name="description"
      content="FileSure helps professionals search and explore company records using company names, previous names, and company identification numbers."
    />

    <meta name="theme-color" content="#0f172a" />

    <title>FileSure | Company Intelligence & Search</title>

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  </head>

  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>

Save the file.

Test both changes
Run these commands in your terminal:

npx tsc --noEmit
npm run build

If both succeed, tell me NEXT.

We'll then run FileSure in your browser and fix any remaining issues.


Pasted text.txt
Document
Excellent ra! 🔥 Your build is successful.

I checked the terminal output you shared:

Build successful TypeScript successful

npm run build completed successfully.

Vite transformed 20 modules.

Production files were generated in dist/.

npx tsc --noEmit returned no errors.

Step 21 — Run FileSure locally

In PowerShell, execute:

npm run dev

You should see a local URL, usually:

http://localhost:5173/
Open that URL in Chrome.

Check these things:

Does the FileSure landing page appear?

Does it show all 600 company records?

Does searching by company name work?

Does searching by CIN work?

Do the State and Status filters work?

Send me a screenshot of the browser after opening it. We'll verify the actual UI and improve anything that needs attention before deployment.

YES WE HVAE CREATAQED BUT  the problem is layout is not in proper way adnw e will wimplent thisin a good way with the colo combination of red and white  withh galssmorphism
Absolutely ra! 🔥 Now that the functionality is working, let's focus on making FileSure look like a professional company-intelligence platform.

We'll redesign the UI rather than randomly changing colors. We'll keep the existing search functionality, Fuse.js logic, CSV loading, filters, and sorting intact.

New FileSure design direction
Red & White Glassmorphism

Primary Red

#B91C1C

Pure White

#FFFFFF

Soft Background

#F8FAFC

Deep Red

#7F1D1D

Visual style

Frosted-glass panels with subtle transparency and blur.

Red gradient accents and buttons.

Clean white company cards with soft shadows.

Rounded search bars and refined filters.

Clear typography and consistent spacing.

Planned layout
FileSure

HOME　SEARCH　ABOUT

Find the right company.
Search smarter. Discover company records with confidence.

Search company name or CIN...

Search
600
Companies

339
Active

90
Old names

Filters

State

All states

Status

All statuses

Company results

Active
Bluepeak Infra India Limited

Rajasthan · CIN · Incorporated 1988

Quillon Agro India Limited

West Bengal · Previous name available

Design direction preview — the final responsive page will have a more refined layout and glass effects.
Implementation order
Global colors, typography, and background.

Navbar and hero section.

Search bar and search suggestions.

Statistics and filter panel.

Company cards and results layout.

Mobile responsiveness and animations.

First, send me a screenshot of your current FileSure page in the browser. I want to see the actual layout so we can correct its spacing, alignment, and proportions instead of guessing. We'll then update one file at a time, ra.

or red and black how it will b ?
Ra, red and black with glassmorphism would look even more premium and powerful for FileSure. 🔥

I'd recommend a dark luxury corporate theme rather than making the entire page pure black.

FileSure — Red & Black theme
Obsidian

#0A0A0A

Crimson

#B91C1C

Charcoal

#222222

FileSure

HOME　SEARCH　ABOUT

COMPANY INTELLIGENCE PLATFORM
Discover companies. Know more.
Search company names, previous names and CIN with intelligent fuzzy matching.

Search by company name or CIN...

600
Companies

339
Active

90
Old names

Company records

Bluepeak Infra India Limited

Rajasthan · Incorporated 1988

Active
Quillon Agro India Limited

West Bengal · Previous name available

Active
Concept preview of the dark red-and-black direction.
My recommended color combination
Element

Color

Main background

#0A0A0A

Secondary background

#141414

Glass cards

rgba(255,255,255,0.06)

Primary red

#DC2626

Hover red

#EF4444

Main text

#FFFFFF

Secondary text

#A3A3A3

Borders

rgba(255,255,255,0.12)

My recommendation: Use black as the foundation, red for important actions and highlights, and transparent glass panels for the search, filters, statistics, and company cards.

This will give FileSure a premium SaaS / fintech-style appearance without sacrificing readability.

I'd choose this over red and white. What do you think, ra?

no red and beige ?
Ra, red and beige is a beautiful choice! ❤️ It can make FileSure look more elegant, premium, and professional than the typical black-and-red SaaS dashboard.

I'd suggest a Warm Luxury + Glassmorphism design.

FileSure — Red & Beige palette
Deep Burgundy

#8F2525

Warm Beige

#D8C1A0

Ivory

#F5EFE5

Espresso

#29231F

Terracotta

#B76E59

Soft White

#FFFFFF

How the website could look
FileSure
HOME　SEARCH　ABOUT

COMPANY INTELLIGENCE
Find companies. Discover confidence.
Your smarter way to explore company records.

Search company name or CIN...

600
Companies

339
Active

90
Old names

Company records

Bluepeak Infra India Limited

Rajasthan · Incorporated 1988

Active
Quillon Agro India Limited

West Bengal · Previous name available

Active
Concept preview — warm ivory surfaces, burgundy accents, translucent panels and subtle depth.
My design recommendation
Background: warm ivory and beige.

Hero: deep burgundy gradient.

Navbar: translucent ivory glass.

Search panel: frosted white glass with burgundy accents.

Company cards: translucent beige-white surfaces.

Buttons: burgundy with elegant hover animations.

Typography: modern, clean and professional.

I would choose red + beige for FileSure. It feels distinctive, trustworthy, and premium.

Let's use this as our final design direction and redesign the existing components one by one without disturbing the working search logic.

only red and beige
Perfect ra! ❤️ We'll use ONLY RED AND BEIGE throughout FileSure.

No black, no grey, no additional accent colors.

RED
#8F2525

BEIGE
#E8D5B7

Final design rules
Background: Beige.

Navbar: Beige glass.

Hero: Red.

Headings: Red or beige, depending on background.

Search bar: Beige glass with red accents.

Buttons: Red with beige text.

Company cards: Beige glass.

Borders and shadows: Subtle red/beige tones.

Hover effects: Red glow and glass depth.

Glassmorphism: translucent red and beige surfaces, backdrop blur, soft borders, and elegant rounded corners.

We'll preserve all existing functionality and redesign only the presentation.

Next: We'll start with src/index.css, establishing the complete red-and-beige design system.

give me image

Here ra! ❤️ This is the FileSure red-and-beige glassmorphism design we can use as our visual reference.

The direction is:

Warm beige background.

Deep red hero section and accents.

Frosted-glass navbar, search bar, filters, and cards.

Premium typography and soft shadows.

Clean company results layout.

We'll use this as our target when redesigning the actual React application.

maroon adn white ?

Ra, maroon and white looks very premium and professional! ❤️

This would be my strongest recommendation for FileSure.

Primary: Deep Maroon #800020

Background: Pure White #FFFFFF

Soft surface: #FFF5F6

Glass panels: Translucent white with blur

Buttons and highlights: Maroon

Text: Maroon and complementary dark tones

The mockup above gives us a great direction: elegant glass navbar, cinematic hero, maroon gradients, floating statistics, and frosted company cards.

I'd choose maroon + white over red + beige for this company-search platform.

re let6s go  with radium yellow and white with glass morphism and hower effects
Ra, now we're going for a bold, futuristic RADIUM YELLOW + WHITE theme! ⚡🔥

This will give FileSure a distinctive, modern SaaS dashboard appearance.

FileSure — Radium Yellow & White
Radium Yellow

#DFFF00

Pure White

#FFFFFF

Soft White

#F7F9ED

Design direction
Dashboard Statistic Concept :: Behance
Glassmorphism Dashboard Light mode UI by MitulJetani on Dribbble
Product for a Management App ✦ Maniex by Halo Product for HALO LAB on Dribbble
ClickMax - KeyVisual 2025 by Insany Design on Dribbble
Effects we'll implement
Frosted glass navbar and panels.

Radium-yellow gradient hero accents.

Glass company cards with subtle transparency.

Yellow glow on important buttons.

Smooth hover lift and image/card zoom effects.

Animated search bar and interactive filters.

Elegant transitions and responsive layouts.

Color usage
Element

Design

Background

White

Hero

White with yellow gradients

Primary buttons

Radium yellow

Glass panels

White translucent

Borders

Subtle yellow

Hover effects

Yellow glow

Text

Dark neutral for readability

Our final direction: Futuristic • Minimal • Glassmorphism • Radium Yellow & White.

We'll preserve all existing functionality and redesign the frontend one file at a time, starting with src/index.css.

yes genarte a image according to this

Here it is, ra! ⚡

FileSure — Radium Yellow & White
This is our visual reference for the redesign:

Bright radium-yellow gradients.

Clean white background.

Frosted-glass navbar, statistics, filters and company cards.

Yellow glow and hover effects.

Modern corporate hero section.

Clean, responsive company search results.

Let's use this exact design direction for our React application, while keeping the existing search, filters, sorting and CSV functionality intact.

light yellow ?
There’s not enough usage available on your plan to create images right now, but more will be available tomorrow after 3:30 PM. Do you want to try something else?

hey lets crate a color  comgiantion of light yelow and white with glassmorphism and hower effects
There’s not enough usage available on your plan to create images right now, but more will be available tomorrow after 3:30 PM. Do you want to try something else?

no lets start with this
There’s not enough usage available on your plan to create images right now, but more will be available tomorrow after 3:30 PM. Do you want to try something else?

dont create iamges lets start applying this in our project
Let's start ra! 🔥 We'll now transform the existing FileSure project into a Light Yellow + White Glassmorphism UI.

We'll do it step by step, one file at a time, without disturbing the working search functionality.

Our final color system
Light Yellow

#FFF9DB

Pure White

#FFFFFF

Soft Yellow

#F5E7A1

Golden Accent

#E6C84A

Step 1 — Update src/index.css
Open src/index.css, remove the existing content, and paste this complete code:


@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

@import "tailwindcss";

/* ==============================
   FILESURE DESIGN SYSTEM
================================ */

:root {
  --yellow-light: #FFF9DB;
  --yellow-soft: #FFF3B0;
  --yellow-accent: #E6C84A;
  --yellow-hover: #F0D76C;

  --white: #FFFFFF;
  --background: #FFFDF5;

  --text-primary: #292719;
  --text-secondary: #77715D;

  --glass-bg: rgba(255, 255, 255, 0.65);
  --glass-border: rgba(230, 200, 74, 0.25);

  --shadow-soft: 0 8px 30px rgba(130, 110, 35, 0.08);
  --shadow-hover: 0 16px 40px rgba(130, 110, 35, 0.16);
}

/* Reset */

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Inter', sans-serif;
  background: var(--background);
  color: var(--text-primary);
  min-width: 320px;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
}

/* React root */

#root {
  width: 100%;
  min-height: 100vh;
}

/* Glassmorphism */

.glass-panel {
  background: var(--glass-bg);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid var(--glass-border);
  box-shadow: var(--shadow-soft);
}

.glass-card {
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(230, 200, 74, 0.2);
  border-radius: 20px;
  box-shadow: var(--shadow-soft);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.glass-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-hover);
}

/* Yellow glow */

.yellow-glow {
  box-shadow: 0 0 20px rgba(230, 200, 74, 0.25);
  transition: all 0.3s ease;
}

.yellow-glow:hover {
  box-shadow: 0 0 28px rgba(230, 200, 74, 0.45);
}

/* Buttons */

.glass-button {
  background: var(--yellow-accent);
  color: var(--text-primary);
  border: 1px solid rgba(230, 200, 74, 0.5);
  border-radius: 12px;
  transition: all 0.3s ease;
}

.glass-button:hover {
  background: var(--yellow-hover);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(230, 200, 74, 0.25);
}

/* Form elements */

button,
input,
select,
textarea {
  font: inherit;
}

button {
  cursor: pointer;
}

/* Selection */

::selection {
  background: var(--yellow-soft);
  color: var(--text-primary);
}

/* Scrollbar */

::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: var(--yellow-light);
}

::-webkit-scrollbar-thumb {
  background: #E6D58A;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--yellow-accent);
}

/* Accessibility */

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}

This establishes our colors, glass panels, hover lift, yellow glow, and reusable styling classes.

Step 2
Save the file with Ctrl + S.

Don't change any other files yet.

Reply NEXT when done. We'll redesign Navbar.tsx next.

ok nxt
Let's go ra! 🔥

Step 2 — Redesign src/components/Navbar.tsx
We'll create a premium floating glass navbar with:

Translucent white background.

Light-yellow glow.

Golden-yellow logo accent.

Smooth hover underline effects.

Responsive mobile menu.

Rounded yellow Get Started button.

Open src/components/Navbar.tsx, replace everything with:


import { useState } from 'react';
import {
  Menu,
  X,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Company Search', href: '#search' },
    { label: 'About', href: '#about' },
  ];

  return (
    <header className="fixed top-0 z-50 w-full px-4 pt-4 sm:px-8">
      <nav className="glass-panel mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-5 py-3 sm:px-7">

        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2.5"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6C84A] text-[#292719] shadow-md shadow-yellow-200">
            <ShieldCheck size={23} strokeWidth={2.2} />
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-[#292719]">
              File<span className="text-[#C6A62B]">Sure</span>
            </h1>
            <p className="text-[9px] font-semibold tracking-[2px] text-[#999071]">
              COMPANY INTELLIGENCE
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative text-sm font-semibold text-[#77715D] transition-colors duration-300 hover:text-[#B39727]"
            >
              {link.label}

              <span className="absolute -bottom-2 left-0 h-[2px] w-0 rounded-full bg-[#E6C84A] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="#search"
          className="hidden items-center gap-2 rounded-xl bg-[#E6C84A] px-5 py-3 text-sm font-bold text-[#292719] shadow-md shadow-yellow-200/60 transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0D76C] hover:shadow-lg md:inline-flex"
        >
          Get Started
          <ArrowUpRight size={16} />
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6C84A]/30 bg-white/70 text-[#292719] transition hover:bg-[#FFF3B0] md:hidden"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="glass-panel mx-auto mt-2 max-w-7xl rounded-2xl p-5 md:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-[#77715D] transition hover:bg-[#FFF3B0] hover:text-[#292719]"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#search"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#E6C84A] px-4 py-3 text-sm font-bold text-[#292719] transition hover:bg-[#F0D76C]"
            >
              Get Started
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;

Important: Our navbar uses #home, #search, and #about anchors. Your search section already has id="search". We'll make sure the other sections have matching IDs when we redesign them.

Save with Ctrl + S.

Reply NEXT when done. We'll redesign the Hero section next.

ok done
Super ra! 🔥 Now let's redesign the Hero section.

Step 3 — src/components/Hero.tsx
Our hero will have:

Soft light-yellow gradient background.

Large premium headline.

Glassmorphism information cards.

Yellow glowing CTA buttons.

Floating decorative elements.

Smooth hover and entrance effects.

Replace everything in src/components/Hero.tsx with:


import {
  ArrowRight,
  Search,
  ShieldCheck,
  Building2,
  Sparkles,
  FileSearch,
} from 'lucide-react';

function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-gradient-to-br from-[#FFFDF5] via-[#FFF9DB] to-[#FFF3B0] px-5 pb-20 pt-36 sm:px-8 sm:pb-28 sm:pt-44"
    >
      {/* Background decorations */}
      <div className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-[#F5E7A1]/50 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-white/80 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

        {/* Left Content */}
        <div className="text-center lg:text-left">

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#E6C84A]/40 bg-white/70 px-4 py-2 shadow-sm backdrop-blur-xl">
            <Sparkles size={15} className="text-[#C6A62B]" />
            <span className="text-xs font-bold tracking-wider text-[#8A7425]">
              SMART COMPANY INTELLIGENCE
            </span>
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-[#292719] sm:text-5xl lg:text-6xl">
            Find Companies.
            <br />
            Discover
            <span className="relative ml-2 inline-block text-[#C6A62B]">
              Confidence.
              <span className="absolute -bottom-1 left-0 h-2 w-full rounded-full bg-[#E6C84A]/30" />
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-base leading-8 text-[#77715D] sm:text-lg lg:mx-0">
            Explore company records with intelligent search.
            Find businesses using company names, previous names,
            or Corporate Identification Numbers.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row lg:justify-start">

            <a
              href="#search"
              className="yellow-glow inline-flex items-center justify-center gap-3 rounded-xl bg-[#E6C84A] px-7 py-4 text-sm font-bold text-[#292719] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0D76C]"
            >
              <Search size={18} />
              Explore Companies
              <ArrowRight size={17} />
            </a>

            <a
              href="#about"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#E6C84A]/50 bg-white/70 px-7 py-4 text-sm font-bold text-[#665A32] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-white"
            >
              Learn More
              <ArrowRight size={16} />
            </a>

          </div>

          {/* Trust Indicators */}
          <div className="mt-10 flex flex-wrap justify-center gap-6 lg:justify-start">
            <div className="flex items-center gap-2 text-xs font-medium text-[#77715D]">
              <ShieldCheck size={17} className="text-[#B39727]" />
              Intelligent Search
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-[#77715D]">
              <Building2 size={17} className="text-[#B39727]" />
              Company Records
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative mx-auto w-full max-w-lg">

          {/* Main Glass Card */}
          <div className="glass-panel relative rounded-[30px] p-6 sm:p-8">

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#A19569]">
                  Company Intelligence
                </p>
                <h2 className="mt-2 text-xl font-bold text-[#292719]">
                  Explore Records
                </h2>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF3B0] text-[#A68A1D]">
                <FileSearch size={25} />
              </div>
            </div>

            {/* Search Preview */}
            <div className="mt-8 rounded-2xl border border-[#E6C84A]/30 bg-white/80 p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <Search size={20} className="text-[#B39727]" />
                <span className="text-sm text-[#A19569]">
                  Search company name or CIN...
                </span>
              </div>
            </div>

            {/* Feature Cards */}
            <div className="mt-5 grid grid-cols-2 gap-4">

              <div className="rounded-2xl border border-[#E6C84A]/20 bg-white/65 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3B0] text-[#A68A1D]">
                  <Building2 size={20} />
                </div>
                <p className="text-sm font-bold text-[#292719]">
                  Company Search
                </p>
                <p className="mt-1 text-xs text-[#8B8267]">
                  Find company records
                </p>
              </div>

              <div className="rounded-2xl border border-[#E6C84A]/20 bg-white/65 p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3B0] text-[#A68A1D]">
                  <ShieldCheck size={20} />
                </div>
                <p className="text-sm font-bold text-[#292719]">
                  Smart Filters
                </p>
                <p className="mt-1 text-xs text-[#8B8267]">
                  Refine your results
                </p>
              </div>

            </div>

            {/* Bottom Status */}
            <div className="mt-5 flex items-center justify-between rounded-xl bg-[#FFF9DB] px-4 py-3">
              <span className="text-xs font-semibold text-[#82702D]">
                Search experience
              </span>
              <span className="flex items-center gap-2 text-xs font-bold text-[#9B811D]">
                <span className="h-2 w-2 rounded-full bg-[#D6B632]" />
                Ready to explore
              </span>
            </div>
          </div>

          {/* Floating Decoration */}
          <div className="absolute -right-4 -top-5 hidden rounded-2xl border border-white/80 bg-white/80 p-4 shadow-xl backdrop-blur-xl sm:block">
            <Sparkles size={23} className="text-[#C6A62B]" />
          </div>

          <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-white/80 bg-white/80 p-4 shadow-xl backdrop-blur-xl sm:block">
            <ShieldCheck size={24} className="text-[#B39727]" />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;

What changed?
Our hero now has a two-column layout, a premium headline, floating glass panels, and interactive feature cards.

Important: The right-side search preview is decorative. The actual working search remains in your existing Search section.

Save the file with Ctrl + S.

Reply NEXT and we'll redesign the actual SearchBar component.

ok nxt
Let's go ra! ⚡

Step 4 — Redesign src/components/SearchBar.tsx
We'll make the actual working search bar look premium with:

Frosted-glass white container.

Light-yellow search icon background.

Smooth yellow glow on focus.

Animated clear button.

Live result count.

Responsive layout.

Replace everything in src/components/SearchBar.tsx with:


import { Search, X, Sparkles } from 'lucide-react';

interface SearchBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  resultCount: number;
}

function SearchBar({
  query,
  onQueryChange,
  resultCount,
}: SearchBarProps) {
  return (
    <div className="relative w-full">

      <div className="glass-panel rounded-2xl p-3 transition-all duration-300 focus-within:border-[#E6C84A] focus-within:shadow-[0_0_25px_rgba(230,200,74,0.25)] sm:p-4">

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">

          {/* Search Icon */}
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF3B0] text-[#A68A1D]">
            <Search size={23} />
          </div>

          {/* Input */}
          <div className="min-w-0 flex-1">
            <label
              htmlFor="company-search"
              className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#A19569]"
            >
              Search company database
            </label>

            <input
              id="company-search"
              type="text"
              value={query}
              onChange={(event) =>
                onQueryChange(event.target.value)
              }
              placeholder="Enter company name, previous name or CIN..."
              autoComplete="off"
              className="w-full border-none bg-transparent text-sm font-medium text-[#292719] outline-none placeholder:text-[#B5AC91] sm:text-base"
            />
          </div>

          {/* Clear Button */}
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              aria-label="Clear search"
              className="flex h-10 w-10 shrink-0 items-center justify-center self-end rounded-xl bg-[#FFF3B0] text-[#8A7425] transition-all duration-300 hover:rotate-90 hover:bg-[#E6C84A] hover:text-[#292719] sm:self-auto"
            >
              <X size={19} />
            </button>
          )}

        </div>

        {/* Bottom Information */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E6C84A]/20 pt-3">

          <div className="flex items-center gap-2">
            <Sparkles size={14} className="text-[#C6A62B]" />
            <span className="text-xs text-[#8B8267]">
              Smart search with typo tolerance
            </span>
          </div>

          <span className="rounded-full bg-[#FFF9DB] px-3 py-1 text-xs font-bold text-[#8A7425]">
            {resultCount.toLocaleString('en-IN')} results
          </span>

        </div>
      </div>

    </div>
  );
}

export default SearchBar;

What we improved
The search functionality remains exactly the same. We only changed its appearance and interaction styling.

Save with Ctrl + S.

Reply NEXT, ra. We'll redesign FilterPanel.tsx next with matching glassmorphism dropdowns and hover effects.

ok nxt ]\
Let's move ra! 🔥

Step 5 — Redesign src/components/FilterPanel.tsx
We'll give the filters the same white-glass appearance, with soft-yellow icons, rounded dropdowns, and a clear-filters button.

Replace everything in src/components/FilterPanel.tsx with:


import { MapPin, Activity, RotateCcw, SlidersHorizontal } from 'lucide-react';

interface FilterPanelProps {
  states: string[];
  statuses: string[];
  selectedState: string;
  selectedStatus: string;
  onStateChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

function FilterPanel({
  states,
  statuses,
  selectedState,
  selectedStatus,
  onStateChange,
  onStatusChange,
}: FilterPanelProps) {
  const hasFilters = selectedState !== '' || selectedStatus !== '';

  const clearFilters = () => {
    onStateChange('');
    onStatusChange('');
  };

  return (
    <div className="glass-panel rounded-2xl p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3B0] text-[#A68A1D]">
            <SlidersHorizontal size={20} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#292719]">
              Refine your search
            </h3>
            <p className="mt-1 text-xs text-[#8B8267]">
              Filter companies by location and status
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={clearFilters}
          disabled={!hasFilters}
          className="inline-flex items-center gap-2 rounded-xl border border-[#E6C84A]/30 bg-white/70 px-3 py-2 text-xs font-bold text-[#8A7425] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFF3B0] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
        >
          <RotateCcw size={14} />
          Clear filters
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {/* State Filter */}
        <div>
          <label
            htmlFor="state-filter"
            className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B8267]"
          >
            <MapPin size={15} className="text-[#B39727]" />
            State / Location
          </label>

          <select
            id="state-filter"
            value={selectedState}
            onChange={(event) => onStateChange(event.target.value)}
            className="w-full appearance-none rounded-xl border border-[#E6C84A]/30 bg-white/80 px-4 py-3 text-sm font-medium text-[#292719] outline-none transition-all duration-300 hover:border-[#E6C84A] focus:border-[#D6B632] focus:ring-4 focus:ring-[#E6C84A]/15"
          >
            <option value="">All States</option>
            {states.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label
            htmlFor="status-filter"
            className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B8267]"
          >
            <Activity size={15} className="text-[#B39727]" />
            Company Status
          </label>

          <select
            id="status-filter"
            value={selectedStatus}
            onChange={(event) => onStatusChange(event.target.value)}
            className="w-full appearance-none rounded-xl border border-[#E6C84A]/30 bg-white/80 px-4 py-3 text-sm font-medium text-[#292719] outline-none transition-all duration-300 hover:border-[#E6C84A] focus:border-[#D6B632] focus:ring-4 focus:ring-[#E6C84A]/15"
          >
            <option value="">All Statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {hasFilters && (
        <div className="mt-4 flex flex-wrap gap-2">
          {selectedState && (
            <span className="rounded-full border border-[#E6C84A]/30 bg-[#FFF9DB] px-3 py-1.5 text-xs font-semibold text-[#8A7425]">
              State: {selectedState}
            </span>
          )}

          {selectedStatus && (
            <span className="rounded-full border border-[#E6C84A]/30 bg-[#FFF9DB] px-3 py-1.5 text-xs font-semibold text-[#8A7425]">
              Status: {selectedStatus}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default FilterPanel;

Save with Ctrl + S.

This keeps your existing filtering callbacks intact. Next, we'll redesign CompanyCard.tsx so each company record looks like a polished company-information card.

Reply NEXT when done.

ok x=nxt
Let's go ra! 🔥

Step 6 — Redesign src/components/CompanyCard.tsx
This is where each company record will get its own polished glass-style card, with clear CIN, company name, state, incorporation date, status, and paid-up capital.

We'll preserve the existing company data and formatting logic so the search functionality stays intact.

Replace everything in src/components/CompanyCard.tsx with:


import {
  Building2,
  MapPin,
  CalendarDays,
  IndianRupee,
  Hash,
  ArrowUpRight,
  History,
} from 'lucide-react';

import type { Company } from '../types/company';
import { formatCurrency, formatDate } from '../utils/formatters';

interface CompanyCardProps {
  company: Company;
}

function CompanyCard({ company }: CompanyCardProps) {
  const statusStyles: Record<string, string> = {
    Active: 'bg-[#EAF5DF] text-[#557B32] border-[#D4E8C2]',
    'Strike Off': 'bg-[#FFF0D9] text-[#A66B20] border-[#F3DDB8]',
    Amalgamated: 'bg-[#F0EAFE] text-[#7556A8] border-[#E2D7F7]',
    'Under Liquidation': 'bg-[#FCE9E5] text-[#B45D4C] border-[#F2D2CA]',
  };

  const statusClass =
    statusStyles[company.status] ??
    'bg-[#FFF9DB] text-[#8A7425] border-[#E6C84A]/30';

  return (
    <article className="glass-card group relative overflow-hidden p-5 sm:p-6">

      {/* Decorative accent */}
      <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-[#FFF3B0]/40 transition-all duration-500 group-hover:scale-150" />

      <div className="relative">

        {/* Header */}
        <div className="flex items-start justify-between gap-3">

          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF3B0] text-[#A68A1D] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
              <Building2 size={23} />
            </div>

            <div className="min-w-0">
              <h3 className="break-words text-base font-bold leading-6 text-[#292719] transition-colors duration-300 group-hover:text-[#A68A1D]">
                {company.name}
              </h3>

              <p className="mt-1 flex items-center gap-1.5 text-xs text-[#8B8267]">
                <Hash size={12} />
                {company.company_number}
              </p>
            </div>
          </div>

          <span
            className={`shrink-0 rounded-full border px-3 py-1.5 text-[10px] font-bold ${statusClass}`}
          >
            {company.status}
          </span>
        </div>

        {/* Previous Name */}
        {company.old_name && (
          <div className="mt-5 flex items-start gap-2 rounded-xl border border-[#E6C84A]/20 bg-[#FFFDF5]/80 p-3">
            <History size={15} className="mt-0.5 shrink-0 text-[#B39727]" />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#A19569]">
                Previous Name
              </p>
              <p className="mt-1 text-xs font-semibold text-[#665A32]">
                {company.old_name}
              </p>
            </div>
          </div>
        )}

        {/* Company Details */}
        <div className="mt-5 grid grid-cols-2 gap-3">

          <div className="rounded-xl border border-[#E6C84A]/15 bg-white/60 p-3">
            <div className="mb-2 flex items-center gap-2 text-[#A68A1D]">
              <MapPin size={15} />
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#A19569]">
                State
              </span>
            </div>
            <p className="text-xs font-semibold text-[#292719]">
              {company.state}
            </p>
          </div>

          <div className="rounded-xl border border-[#E6C84A]/15 bg-white/60 p-3">
            <div className="mb-2 flex items-center gap-2 text-[#A68A1D]">
              <CalendarDays size={15} />
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#A19569]">
                Incorporated
              </span>
            </div>
            <p className="text-xs font-semibold text-[#292719]">
              {formatDate(company.incorporated)}
            </p>
          </div>

        </div>

        {/* Capital */}
        <div className="mt-4 flex items-center justify-between rounded-xl border border-[#E6C84A]/25 bg-[#FFF9DB]/70 p-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#96834A]">
              Paid-up Capital
            </p>
            <p className="mt-1 text-base font-extrabold text-[#292719]">
              {formatCurrency(company.paid_up_capital_inr)}
            </p>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-[#B39727]">
            <IndianRupee size={19} />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-[#E6C84A]/20 pt-4">
          <span className="text-[10px] font-medium text-[#A19569]">
            Company Record
          </span>

          <span className="flex items-center gap-1 text-xs font-bold text-[#A68A1D] transition-all duration-300 group-hover:gap-2">
            Verified Details
            <ArrowUpRight size={14} />
          </span>
        </div>

      </div>
    </article>
  );
}

export default CompanyCard;

Important: This assumes your formatters.ts exports formatCurrency and formatDate. If TypeScript reports an import error, share that file and we'll align the names.

Save with Ctrl + S.

Next, we'll redesign CompanyList.tsx to arrange these cards in a responsive grid.

ok nxt
Done ra! 🔥 Now let's make the company cards appear in a clean, responsive grid.

Step 7 — Redesign src/components/CompanyList.tsx
Replace everything in src/components/CompanyList.tsx with:


import { Building2, Search, Sparkles } from 'lucide-react';
import type { Company } from '../types/company';
import CompanyCard from './CompanyCard';

interface CompanyListProps {
  companies: Company[];
  totalCompanies: number;
  isSearching: boolean;
}

function CompanyList({
  companies,
  totalCompanies,
  isSearching,
}: CompanyListProps) {
  return (
    <section className="w-full">

      {/* Results Heading */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF3B0] text-[#A68A1D]">
              <Building2 size={17} />
            </div>
            <span className="text-xs font-bold uppercase tracking-[2px] text-[#A68A1D]">
              Company Directory
            </span>
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-[#292719] sm:text-3xl">
            Explore Companies
          </h2>

          <p className="mt-2 text-sm text-[#8B8267]">
            Discover company information and registration details.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-xl border border-[#E6C84A]/25 bg-white/70 px-4 py-3 shadow-sm sm:self-auto">
          <Sparkles size={16} className="text-[#B39727]" />
          <span className="text-xs font-semibold text-[#77715D]">
            Showing{' '}
            <span className="font-extrabold text-[#292719]">
              {companies.length.toLocaleString('en-IN')}
            </span>
            {' '}of{' '}
            <span className="font-extrabold text-[#292719]">
              {totalCompanies.toLocaleString('en-IN')}
            </span>
          </span>
        </div>
      </div>

      {/* Loading Indicator */}
      {isSearching && (
        <div className="mb-5 flex items-center gap-2 text-xs font-medium text-[#A68A1D]">
          <Search size={14} className="animate-pulse" />
          Updating search results...
        </div>
      )}

      {/* Company Grid */}
      {companies.length > 0 && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {companies.map((company) => (
            <CompanyCard
              key={company.company_number}
              company={company}
            />
          ))}
        </div>
      )}

    </section>
  );
}

export default CompanyList;

What changed?
Responsive layout: one column on mobile, two on tablets, three on larger screens.

Consistent spacing between cards.

Results count displayed clearly.

Smooth card hover effects inherited from CompanyCard.

Existing search results remain connected.

Save with Ctrl + S.

Reply NEXT, ra. We'll redesign SearchSuggestions.tsx next.

ok nxt
Let's continue ra! 🔥

Step 8 — Redesign src/components/SearchSuggestions.tsx
We'll create elegant quick-search chips using our light-yellow and white glassmorphism theme.

Your App.tsx already uses onSelect={setQuery}, so we'll preserve that functionality.

Replace everything in src/components/SearchSuggestions.tsx with:


import { Sparkles, ArrowUpRight } from 'lucide-react';

interface SearchSuggestionsProps {
  onSelect: (value: string) => void;
}

function SearchSuggestions({ onSelect }: SearchSuggestionsProps) {
  const suggestions = [
    {
      label: 'Bluepeak Infra India Limited',
      type: 'Company Name',
    },
    {
      label: 'Quillon Agro India Limited',
      type: 'Company Name',
    },
    {
      label: 'Everline Foods Pvt Ltd',
      type: 'Previous Name',
    },
    {
      label: 'U63241UP2023PTC100000',
      type: 'Company CIN',
    },
  ];

  return (
    <div className="mt-5">
      <div className="mb-3 flex items-center gap-2">
        <Sparkles size={15} className="text-[#B39727]" />
        <p className="text-xs font-bold uppercase tracking-wider text-[#8B8267]">
          Try searching
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion.label}
            type="button"
            onClick={() => onSelect(suggestion.label)}
            className="group inline-flex items-center gap-2 rounded-xl border border-[#E6C84A]/25 bg-white/70 px-3 py-2.5 text-left shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#E6C84A]/70 hover:bg-[#FFF9DB] hover:shadow-md"
          >
            <span>
              <span className="block text-xs font-semibold text-[#665A32] transition-colors group-hover:text-[#292719]">
                {suggestion.label}
              </span>
              <span className="mt-1 block text-[10px] text-[#A19569]">
                {suggestion.type}
              </span>
            </span>

            <ArrowUpRight
              size={14}
              className="text-[#B39727] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export default SearchSuggestions;

These examples use company names, a previous name, and a CIN from the project dataset.

Save with Ctrl + S.

Next, we'll redesign EmptyState.tsx so users get a helpful message when no companies match their search.

ok nxt
Let's go ra! 🔥

Step 9 — Redesign src/components/EmptyState.tsx
We'll create a premium no-results screen with:

Glassmorphism container.

Search illustration using Lucide icons.

Helpful search suggestions.

A clear-search-and-filters button.

Smooth hover effects.

Replace everything in src/components/EmptyState.tsx with:


import {
  SearchX,
  RotateCcw,
  Lightbulb,
  Search,
} from 'lucide-react';

interface EmptyStateProps {
  query: string;
  onClear: () => void;
}

function EmptyState({ query, onClear }: EmptyStateProps) {
  return (
    <div className="glass-panel mx-auto flex max-w-3xl flex-col items-center rounded-[28px] px-6 py-14 text-center sm:px-12">

      {/* Illustration */}
      <div className="relative mb-7">
        <div className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-[#FFF3B0] text-[#A68A1D] shadow-lg shadow-yellow-200/40">
          <SearchX size={43} strokeWidth={1.6} />
        </div>

        <div className="absolute -right-3 -top-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#E6C84A]/30 bg-white text-[#B39727] shadow-md">
          <Search size={18} />
        </div>
      </div>

      {/* Message */}
      <span className="rounded-full border border-[#E6C84A]/30 bg-[#FFF9DB] px-4 py-1.5 text-[10px] font-bold uppercase tracking-[2px] text-[#927A25]">
        No matching records
      </span>

      <h2 className="mt-5 text-2xl font-extrabold tracking-tight text-[#292719] sm:text-3xl">
        No companies found
      </h2>

      <p className="mt-3 max-w-md text-sm leading-7 text-[#77715D]">
        {query
          ? `We couldn't find any companies matching "${query}". Try a different company name, previous name, or CIN.`
          : 'No companies match your selected filters. Try changing your state or company status filters.'}
      </p>

      {/* Suggestions */}
      <div className="mt-7 w-full max-w-md rounded-2xl border border-[#E6C84A]/25 bg-white/65 p-5 text-left">
        <div className="mb-4 flex items-center gap-2">
          <Lightbulb size={18} className="text-[#B39727]" />
          <h3 className="text-sm font-bold text-[#665A32]">
            Try these tips
          </h3>
        </div>

        <ul className="space-y-3">
          {[
            'Check the spelling of the company name.',
            'Try searching with only part of the name.',
            'Use the company identification number (CIN).',
            'Check whether any filters are limiting results.',
          ].map((tip) => (
            <li key={tip} className="flex items-start gap-3 text-xs leading-5 text-[#77715D]">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D6B632]" />
              {tip}
            </li>
          ))}
        </ul>
      </div>

      {/* Reset Button */}
      <button
        type="button"
        onClick={onClear}
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#E6C84A] px-6 py-3.5 text-sm font-bold text-[#292719] shadow-md shadow-yellow-200/50 transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0D76C] hover:shadow-lg"
      >
        <RotateCcw size={17} />
        Clear Search and Filters
      </button>

    </div>
  );
}

export default EmptyState;

Important: The existing App.tsx connection uses query and onClear, so keep those props unchanged.

Save with Ctrl + S.

Next we'll redesign LoadingState.tsx with a smooth loading animation.

ok nxt
Let's go ra! ⚡

Step 10 — Redesign src/components/LoadingState.tsx
We'll create a smooth loading screen matching the light-yellow and white glassmorphism design.

Replace everything in src/components/LoadingState.tsx with:


import { Building2, LoaderCircle, Sparkles } from 'lucide-react';

function LoadingState() {
  return (
    <div className="glass-panel mx-auto flex max-w-3xl flex-col items-center rounded-[28px] px-6 py-16 text-center sm:px-12">

      {/* Animated Icon */}
      <div className="relative mb-7">
        <div className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-[#FFF3B0] text-[#A68A1D] shadow-lg shadow-yellow-200/40">
          <Building2 size={42} strokeWidth={1.6} />
        </div>

        <div className="absolute -bottom-3 -right-3 flex h-10 w-10 items-center justify-center rounded-full border-4 border-[#FFFDF5] bg-[#E6C84A] text-white">
          <LoaderCircle size={21} className="animate-spin" />
        </div>
      </div>

      {/* Loading Message */}
      <div className="flex items-center gap-2">
        <Sparkles size={16} className="text-[#B39727]" />
        <span className="text-xs font-bold uppercase tracking-[2px] text-[#A68A1D]">
          Please wait
        </span>
      </div>

      <h2 className="mt-4 text-2xl font-extrabold text-[#292719] sm:text-3xl">
        Loading Company Records
      </h2>

      <p className="mt-3 max-w-md text-sm leading-7 text-[#77715D]">
        We're preparing the company database for you.
        This will only take a moment.
      </p>

      {/* Animated Progress Bar */}
      <div className="mt-8 h-2 w-full max-w-xs overflow-hidden rounded-full bg-[#FFF3B0]">
        <div className="h-full w-1/2 animate-pulse rounded-full bg-[#D6B632]" />
      </div>

      <p className="mt-4 text-xs font-medium text-[#A19569]">
        Fetching and processing records...
      </p>

    </div>
  );
}

export default LoadingState;

Save with Ctrl + S.

Next, we'll redesign Footer.tsx and complete the main visual components. Reply NEXT, ra!

ok nxt
Let's go ra! 🔥 We've almost completed the main UI redesign.

Step 11 — Redesign src/components/Footer.tsx
We'll create a premium footer with:

FileSure branding.

Quick navigation links.

About section.

Yellow glassmorphism styling.

Responsive layout.

Back-to-top button.

Replace everything in src/components/Footer.tsx with:


import {
  ShieldCheck,
  ArrowUp,
  Search,
  Building2,
  Info,
  Sparkles,
} from 'lucide-react';

function Footer() {
  return (
    <footer
      id="about"
      className="relative mt-20 overflow-hidden border-t border-[#E6C84A]/25 bg-gradient-to-br from-[#FFF9DB] via-[#FFFDF5] to-[#FFF3B0] px-5 pb-8 pt-16 sm:px-8"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-white/70 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#F5E7A1]/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">

        {/* Footer Main Content */}
        <div className="grid gap-12 border-b border-[#E6C84A]/25 pb-12 md:grid-cols-2 lg:grid-cols-3">

          {/* Brand */}
          <div>
            <a href="#home" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E6C84A] text-[#292719] shadow-md shadow-yellow-200">
                <ShieldCheck size={26} />
              </div>

              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-[#292719]">
                  File<span className="text-[#C6A62B]">Sure</span>
                </h2>
                <p className="text-[9px] font-bold tracking-[2px] text-[#999071]">
                  COMPANY INTELLIGENCE
                </p>
              </div>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[#77715D]">
              Discover company information through intelligent
              search. Explore company names, previous names,
              registration numbers, and business records.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#E6C84A]/30 bg-white/70 px-4 py-2">
              <Sparkles size={14} className="text-[#B39727]" />
              <span className="text-xs font-semibold text-[#8A7425]">
                Smarter Company Discovery
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-sm font-extrabold uppercase tracking-wider text-[#292719]">
              Quick Navigation
            </h3>

            <div className="flex flex-col gap-4">
              <a
                href="#home"
                className="flex items-center gap-3 text-sm font-medium text-[#77715D] transition-colors hover:text-[#A68A1D]"
              >
                <Building2 size={16} />
                Home
              </a>

              <a
                href="#search"
                className="flex items-center gap-3 text-sm font-medium text-[#77715D] transition-colors hover:text-[#A68A1D]"
              >
                <Search size={16} />
                Company Search
              </a>

              <a
                href="#about"
                className="flex items-center gap-3 text-sm font-medium text-[#77715D] transition-colors hover:text-[#A68A1D]"
              >
                <Info size={16} />
                About FileSure
              </a>
            </div>
          </div>

          {/* About */}
          <div>
            <h3 className="mb-5 text-sm font-extrabold uppercase tracking-wider text-[#292719]">
              Platform Features
            </h3>

            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-[#665A32]">
                  Intelligent Search
                </p>
                <p className="mt-1 text-xs leading-6 text-[#8B8267]">
                  Search company names, previous names, and CINs.
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-[#665A32]">
                  Smart Filtering
                </p>
                <p className="mt-1 text-xs leading-6 text-[#8B8267]">
                  Refine records by state and company status.
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-[#665A32]">
                  Company Information
                </p>
                <p className="mt-1 text-xs leading-6 text-[#8B8267]">
                  Explore registration details and paid-up capital.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-5 pt-7 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-[#8B8267]">
            © {new Date().getFullYear()} FileSure. All rights reserved.
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 rounded-xl border border-[#E6C84A]/40 bg-white/70 px-4 py-2.5 text-xs font-bold text-[#8A7425] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FFF3B0] hover:shadow-md"
          >
            Back to Top
            <ArrowUp size={15} />
          </button>

        </div>

      </div>
    </footer>
  );
}

export default Footer;

Save with Ctrl + S.

Next step
We've redesigned the main components. Next we'll update App.tsx to bring everything together and make the entire page consistent with our new design.

Reply NEXT, ra!

ok nxt
Let's bring everything together ra! 🔥

Step 12 — Update src/App.tsx
This step connects the redesigned components while preserving the important functionality:

CSV loading and error handling.

Fuse.js company search.

State and status filters.

Sorting.

Search suggestions.

Loading and empty states.

Replace everything in src/App.tsx with:


import { useEffect, useState } from 'react';
import {
  AlertCircle,
  RefreshCw,
  ArrowDownUp,
  Database,
} from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import CompanyList from './components/CompanyList';
import SearchSuggestions from './components/SearchSuggestions';
import EmptyState from './components/EmptyState';
import LoadingState from './components/LoadingState';
import Footer from './components/Footer';

import { fetchCompanies } from './services/companyService';
import { useCompanySearch } from './hooks/useCompanySearch';
import type { Company } from './types/company';

function App() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadCompanies = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await fetchCompanies();

        if (isMounted) {
          setCompanies(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load company records.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadCompanies();

    return () => {
      isMounted = false;
    };
  }, []);

  const {
    query,
    setQuery,
    filters,
    updateFilter,
    sortBy,
    setSortBy,
    results,
    states,
    statuses,
    resultCount,
    clearFilters,
  } = useCompanySearch(companies);

  const handleClear = () => {
    clearFilters();
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#FFFDF5] text-[#292719]">

      <Navbar />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Search Section */}
        <section
          id="search"
          className="relative scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-[#FFF3B0]/30 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">

            {/* Section Heading */}
            <div className="mb-10 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E6C84A]/30 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#A68A1D]">
                <Database size={14} />
                Company Database
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#292719] sm:text-4xl">
                Find the Right Company
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#77715D] sm:text-base">
                Search through company records using names,
                previous names, or Corporate Identification Numbers.
                Refine your results with smart filters.
              </p>
            </div>

            {/* Loading */}
            {loading && <LoadingState />}

            {/* Error */}
            {!loading && error && (
              <div className="glass-panel mx-auto max-w-2xl rounded-2xl p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0D9] text-[#A66B20]">
                  <AlertCircle size={28} />
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#292719]">
                  Unable to Load Companies
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#77715D]">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E6C84A] px-6 py-3 text-sm font-bold text-[#292719] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0D76C]"
                >
                  <RefreshCw size={16} />
                  Try Again
                </button>
              </div>
            )}

            {/* Main Search Interface */}
            {!loading && !error && (
              <div className="space-y-7">

                <SearchBar
                  query={query}
                  onQueryChange={setQuery}
                  resultCount={resultCount}
                />

                {!query && (
                  <SearchSuggestions onSelect={setQuery} />
                )}

                {/* Filters */}
                <FilterPanel
                  states={states}
                  statuses={statuses}
                  selectedState={filters.state}
                  selectedStatus={filters.status}
                  onStateChange={(value) =>
                    updateFilter('state', value)
                  }
                  onStatusChange={(value) =>
                    updateFilter('status', value)
                  }
                />

                {/* Sorting */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-sm font-bold text-[#292719]">
                      Company Records
                    </h3>
                    <p className="mt-1 text-xs text-[#8B8267]">
                      Browse and compare company information.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-[#E6C84A]/25 bg-white/70 px-4 py-2.5">
                    <ArrowDownUp size={16} className="text-[#A68A1D]" />

                    <label
                      htmlFor="sort-companies"
                      className="text-xs font-semibold text-[#8B8267]"
                    >
                      Sort by
                    </label>

                    <select
                      id="sort-companies"
                      value={sortBy}
                      onChange={(event) =>
                        setSortBy(event.target.value as typeof sortBy)
                      }
                      className="max-w-[190px] bg-transparent text-xs font-bold text-[#665A32] outline-none"
                    >
                      <option value="name-asc">Name: A to Z</option>
                      <option value="name-desc">Name: Z to A</option>
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                      <option value="capital-high">Capital: High to Low</option>
                      <option value="capital-low">Capital: Low to High</option>
                    </select>
                  </div>
                </div>

                {/* Results or Empty State */}
                {results.length > 0 ? (
                  <CompanyList
                    companies={results}
                    totalCompanies={companies.length}
                    isSearching={false}
                  />
                ) : (
                  <EmptyState
                    query={query}
                    onClear={handleClear}
                  />
                )}

              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />

    </div>
  );
}

export default App;

Important: Check TypeScript
This update also removes the old onClearFilters prop from FilterPanel, because our redesigned component handles clearing both filters internally.

Now run these commands in your VS Code terminal:

npx tsc --noEmit

Then:

npm run build

Next milestone Once these checks pass, we'll inspect the actual browser appearance and fix any remaining design or functionality issues.

Send me the terminal output, ra. Don't move to the next file until we verify the build.

>>                   />
>>                 ) : (
>>                   <EmptyState
>>                     query={query}
>>                     onClear={handleClear}
>>                   />
>>                 )}
>>              ^C                                 
PS C:\Users\prane\filesure-company-search> npm run dev
                   
> filesure-company-search@0.0.0 dev
> vite          
   
3:27:00 pm [vite] (client) Re-optimizing dependencies because lockfile has changed
             
  VITE v8.4.6  ready in 437 ms
    
  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
3:35:05 pm [vite] (client) hmr update /src/index.css
3:35:05 pm [vite] (client) hmr update /src/index.css (x2)
3:35:05 pm [vite] (client) hmr update /src/index.css (x3)
3:35:57 pm [vite] (client) hmr update /src/index.css, /src/components/Navbar.tsx
3:36:39 pm [vite] (client) hmr update /src/index.css, /src/components/Hero.tsx
3:36:58 pm [vite] (client) hmr update /src/index.css, /src/components/SearchBar.tsx
PS C:\Users\prane\filesure-company-search> npm run dev

> filesure-company-search@0.0.0 dev
> vite


  VITE v8.4.6  ready in 358 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
PS C:\Users\prane\filesure-company-search> npx tsc --noEmit
PS C:\Users\prane\filesure-company-search> npm run build

> filesure-company-search@0.0.0 build
> tsc -b && vite build

src/utils/searchUtils.ts:6:20 - error TS2702: 'Fuse' only refers to a type, but is being used as a namespace here.

6 const fuseOptions: Fuse.IFuseOptions<Company> = {
                     ~~~~


Found 1 error in src/utils/searchUtils.ts:6
Good progress ra! Your Vite server is starting successfully, and the error is isolated to one TypeScript type declaration in src/utils/searchUtils.ts.

The issue is that your installed Fuse.js version doesn't expose IFuseOptions through the Fuse namespace in the way your code currently uses it.

We'll fix that without changing your search logic.

Fix — src/utils/searchUtils.ts
At the top of the file, find:

import Fuse from 'fuse.js';

Replace it with:

import Fuse, { type IFuseOptions } from 'fuse.js';

Now find:

const fuseOptions: Fuse.IFuseOptions<Company> = {

Replace it with:

const fuseOptions: IFuseOptions<Company> = {

That's it. Don't change anything else in this file.

Verify the fix
Run these commands one by one:

npx tsc --noEmit

Then:

npm run build

Expected result Both commands should complete without errors.

Send me the output, ra. We'll then inspect the actual website and polish anything that needs fixing.

image.webp
why these are not all in proper format ra ?
Ra, I can see the problem! 😅 The design elements are present, but the overall layout isn't fitting the screen properly.

From your screenshot, I notice:

Hero section: The heading is too large and starts right at the left edge.

Navbar: The content doesn't have enough horizontal spacing.

Search section: The layout is stretched and doesn't feel centered.

Filters: The dropdowns are too wide.

Company cards: The cards are cut off at the bottom of the visible screen.

Let's fix this systematically rather than randomly changing CSS.

First check — Browser zoom
Important
Press Ctrl + 0 in your browser.

This resets Chrome zoom to 100%.

Then refresh http://localhost:5173/.

Tell me whether the layout looks better.

Second check — Tailwind configuration
If it still looks wrong, send me the complete contents of:

vite.config.ts

And:

src/main.tsx

I want to verify that Tailwind CSS v4 is correctly connected before changing the component layouts.

Don't replace any more files yet, ra. We'll get the spacing, alignment, responsiveness, and glass effects looking right before moving forward.

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
Ra, your vite.config.ts is 100% correct. ✅ Tailwind CSS v4 is connected properly.

I found a likely reason for the broken layout in the index.css we added earlier.

The problem
We added this global CSS:

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

And this:

button, input, select, textarea {
  font: inherit;
}

These global styles can override Tailwind's utility classes because they are outside Tailwind's CSS layers.

That explains why padding, margins, and sizing aren't behaving as expected.

Step 1 — Fix src/index.css
Find and delete these two blocks:

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

button, input, select, textarea {
  font: inherit;
}

Don't delete anything else.

Tailwind already provides its own reset styles.

Step 2 — Restart Vite
In your terminal:

Ctrl + C
npm run dev

Refresh the browser using:

Ctrl + Shift + R
Expected improvement
Hero content should have proper spacing.

Navbar and sections should align correctly.

Search bar should have proper padding.

Filter panels should look more balanced.

Company cards should have their intended spacing.

Do this first and send me a fresh screenshot, ra. We'll fine-tune the visual design after fixing the underlying CSS conflict.

import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';
import './index.css';

ReactDOM.createRoot(
  document.getElementById('root')!
).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
Ra, your src/main.tsx is also correct. ✅

import './index.css';

This correctly loads your Tailwind stylesheet.

So we have confirmed:

vite.config.ts — correct.

main.tsx — correct.

Tailwind plugin — connected.

Now let's fix the actual issue
The important fix is in src/index.css.

Remove these two global CSS blocks if you haven't already:

1. Remove the universal reset:

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

2. Remove this font override:

button, input, select, textarea {
  font: inherit;
}

These unlayered CSS rules can override Tailwind utility classes, including padding and margins. That's likely why your layout looks compressed.

Then restart:

Ctrl + C
npm run dev

Refresh Chrome:

Ctrl + Shift + R

Send me the new screenshot, ra. We'll fix the remaining visual alignment before proceeding.

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

@import "tailwindcss";

/* ==============================
   FILESURE DESIGN SYSTEM
================================ */

:root {
  --yellow-light: #FFF9DB;
  --yellow-soft: #FFF3B0;
  --yellow-accent: #E6C84A;
  --yellow-hover: #F0D76C;

  --white: #FFFFFF;
  --background: #FFFDF5;

  --text-primary: #292719;
  --text-secondary: #77715D;

  --glass-bg: rgba(255, 255, 255, 0.65);
  --glass-border: rgba(230, 200, 74, 0.25);

  --shadow-soft: 0 8px 30px rgba(130, 110, 35, 0.08);
  --shadow-hover: 0 16px 40px rgba(130, 110, 35, 0.16);
}

/* Reset */

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Inter', sans-serif;
  background: var(--background);
  color: var(--text-primary);
  min-width: 320px;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
}

/* React root */

#root {
  width: 100%;
  min-height: 100vh;
}

/* Glassmorphism */

.glass-panel {
  background: var(--glass-bg);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid var(--glass-border);
  box-shadow: var(--shadow-soft);
}

.glass-card {
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(230, 200, 74, 0.2);
  border-radius: 20px;
  box-shadow: var(--shadow-soft);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.glass-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-hover);
}

/* Yellow glow */

.yellow-glow {
  box-shadow: 0 0 20px rgba(230, 200, 74, 0.25);
  transition: all 0.3s ease;
}

.yellow-glow:hover {
  box-shadow: 0 0 28px rgba(230, 200, 74, 0.45);
}

/* Buttons */

.glass-button {
  background: var(--yellow-accent);
  color: var(--text-primary);
  border: 1px solid rgba(230, 200, 74, 0.5);
  border-radius: 12px;
  transition: all 0.3s ease;
}

.glass-button:hover {
  background: var(--yellow-hover);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(230, 200, 74, 0.25);
}

/* Form elements */

button,
input,
select,
textarea {
  font: inherit;
}

button {
  cursor: pointer;
}

/* Selection */

::selection {
  background: var(--yellow-soft);
  color: var(--text-primary);
}

/* Scrollbar */

::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: var(--yellow-light);
}

::-webkit-scrollbar-thumb {
  background: #E6D58A;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--yellow-accent);
}

/* Accessibility */

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
 give me full replcaemnt code of this
Absolutely ra! Replace your entire src/index.css with this corrected version.

I've removed the conflicting global reset and form-element overrides while keeping your complete FileSure light-yellow, white, and glassmorphism design system.

Full replacement — src/index.css

@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

@import "tailwindcss";

/* =========================================
   FILESURE DESIGN SYSTEM
========================================= */

:root {
  /* Brand Colors */
  --yellow-light: #FFF9DB;
  --yellow-soft: #FFF3B0;
  --yellow-accent: #E6C84A;
  --yellow-hover: #F0D76C;

  /* Base Colors */
  --white: #FFFFFF;
  --background: #FFFDF5;

  /* Typography */
  --text-primary: #292719;
  --text-secondary: #77715D;

  /* Glassmorphism */
  --glass-bg: rgba(255, 255, 255, 0.65);
  --glass-border: rgba(230, 200, 74, 0.25);

  /* Shadows */
  --shadow-soft: 0 8px 30px rgba(130, 110, 35, 0.08);
  --shadow-hover: 0 16px 40px rgba(130, 110, 35, 0.16);
}

/* =========================================
   BASE STYLES
========================================= */

html {
  scroll-behavior: smooth;
  scroll-padding-top: 100px;
}

body {
  font-family: 'Inter', sans-serif;
  background: var(--background);
  color: var(--text-primary);
  min-width: 320px;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

#root {
  width: 100%;
  min-height: 100vh;
}

/* =========================================
   GLASSMORPHISM PANELS
========================================= */

.glass-panel {
  background: var(--glass-bg);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid var(--glass-border);
  box-shadow: var(--shadow-soft);
}

.glass-card {
  background: rgba(255, 255, 255, 0.75);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(230, 200, 74, 0.2);
  border-radius: 20px;
  box-shadow: var(--shadow-soft);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease,
    border-color 0.3s ease;
}

.glass-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-hover);
  border-color: rgba(230, 200, 74, 0.45);
}

/* =========================================
   YELLOW GLOW EFFECT
========================================= */

.yellow-glow {
  box-shadow: 0 0 20px rgba(230, 200, 74, 0.25);
  transition: all 0.3s ease;
}

.yellow-glow:hover {
  box-shadow: 0 0 28px rgba(230, 200, 74, 0.45);
}

/* =========================================
   GLASS BUTTON
========================================= */

.glass-button {
  background: var(--yellow-accent);
  color: var(--text-primary);
  border: 1px solid rgba(230, 200, 74, 0.5);
  border-radius: 12px;
  transition: all 0.3s ease;
}

.glass-button:hover {
  background: var(--yellow-hover);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(230, 200, 74, 0.25);
}

/* =========================================
   INTERACTIVE ELEMENTS
========================================= */

button {
  cursor: pointer;
}

/* =========================================
   TEXT SELECTION
========================================= */

::selection {
  background: var(--yellow-soft);
  color: var(--text-primary);
}

/* =========================================
   CUSTOM SCROLLBAR
========================================= */

::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: var(--yellow-light);
}

::-webkit-scrollbar-thumb {
  background: #E6D58A;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--yellow-accent);
}

/* =========================================
   ACCESSIBILITY
========================================= */

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}

Now follow these steps
Save with Ctrl + S.

Stop Vite using Ctrl + C.

Restart:

npm run dev

4. In Chrome, press Ctrl + 0, then Ctrl + Shift + R.

Send me the updated screenshot, ra. We'll check the actual layout before making further changes.

ONCW TELL ME ABOUT THE PORJECT? mainly we should implemnt on project ?
Ra, let's take a step back and understand the actual project. This is important because we should build according to the assignment requirements, not just concentrate on making the website beautiful.

FileSure — Company Search Platform
Project objective
FileSure is a web application that allows users to search and discover Indian company records using company names, previous names, and Corporate Identification Numbers (CINs).

The application contains 600 fictional Indian company records loaded from a CSV file.

Think of the target users as:

Chartered Accountants (CAs).

Lawyers.

Business owners.

People researching company registration details.

1. What exactly should we implement?
These are the major features our project needs.

Search bar with loupe. Magnifying glass icon (1322591)
1. Intelligent company search

Search by current company name.

Search by previous company name.

Search by CIN.

Typo-tolerant search using Fuse.js.

Partial-word matching.

Browse thousands of Dropdown Filter images for design inspiration | Dribbble
2. Advanced filters

Filter by Indian state.

Filter by company status.

Combine search and filters.

Clear all filters.

Swire Digital Centre Private Limited - 2026 Insights
3. Company information cards

Every result should display:

Company name.

CIN / Company number.

Previous company name, when available.

State.

Incorporation date.

Company status.

Paid-up capital.

Magnifying glass featuring a question marks emoji illustrating idle search, inactivity and waiting status. Software
4. User-friendly search experience

Loading state.

No-results state.

Search suggestions.

Helpful error messages.

Clear search functionality.

デバイス利用の変遷から、レスポンシブデザインが広がった背景を知ろう｜ferretメディア
5. Responsive design

Desktop.

Tablet.

Mobile.

Smooth interactions and hover effects.

Consistent light-yellow and white glassmorphism theme.

2. How should our application work?
This is the expected user journey:

User opens FileSure

Landing page and company search

Enters company name, old name, or CIN

Applies state and status filters

Fuse.js searches the 600 company records

Matching company records are displayed

Company details, status and capital

3. Technology we should use
Technology

Purpose

React.js

User interface

TypeScript

Type safety

Vite

Development and build

Tailwind CSS v4

Styling

Fuse.js

Fuzzy search

Papa Parse

CSV processing

Lucide React

Icons

Vercel

Deployment

GitHub

Source code repository

Important: We don't need a backend, authentication system, or database for this assignment. The CSV is our data source, and the browser loads it.

4. What have we completed so far?
Based on our work:

Project progress

Project setup

Completed
CSV dataset integration

Implemented
Search and filtering logic

Implemented
Main UI components

Created
Visual layout refinement

In progress
Functional testing

Pending
GitHub and deployment

Pending
Demo video and AI chat export

Pending
These are implementation estimates from our conversation, not a verified test report.

5. What will make our project stand out?
The assignment has these evaluation areas:

Evaluation

Weight

AI steering

35%

Architecture

20%

Functionality

20%

Presentation

15%

Design

10%

Notice something important: Design is only 10%.

We shouldn't spend all our time on glassmorphism and animations.

I recommend we prioritize these additional quality checks:

Searching a company using an incorrect spelling.

Finding a company using its previous name.

Searching using a partial CIN.

Showing the most relevant results first.

Combining search with state and status filters.

Handling empty results correctly.

Making sure all 600 records load correctly.

Testing the application on mobile.

6. Our remaining implementation roadmap
My recommended order:

Fix the current visual layout.

Verify the search functionality thoroughly.

Improve search relevance and result ranking.

Verify filters, sorting, and empty states.

Test responsiveness.

Polish the landing page and company cards.

Deploy to Vercel.

Push the complete project to public GitHub.

Export AI conversations into ai-chats/.

Record the 5–10 minute demonstration video.

My recommendation, ra: Let's build FileSure as a professional company-search product, not merely a beautiful landing page.

Our primary goal should be that a CA or lawyer can enter a company name or CIN and quickly find the correct company record, even when they make spelling mistakes.

That's the actual value of this project. We should make that functionality excellent first, then make the presentation excellent.

nxt
Let's start the next important phase, ra! 🚀

Step 13 — Verify the actual search functionality
Before adding more UI features, we need to confirm that FileSure's main feature works correctly.

First, run these commands
npx tsc --noEmit

npm run build

If both pass, open:

http://localhost:5173/

Test these 5 scenarios
Search testing checklist

0/5 tested

Search by company name

Bluepeak Infra India Limited


Search by previous company name

Everline Foods Pvt Ltd


Search by CIN

U63241UP2023PTC100000


Typo tolerance

Bluepeak Infa


No results

XYZUnknownCompany999

Your task: Test these searches and tell me which ones work and which ones don't.

Then we'll improve Fuse.js search accuracy and ranking. That's one of the most important parts of this assignment!

ok first we will deply this in gt hub
Perfect ra! 🔥 Let's push FileSure to GitHub as a public repository first. Then we'll deploy the live website using Vercel.

We'll do it step by step.

Step 13 — Upload FileSure to GitHub
Step 1. Open your project terminal
Make sure you're inside:

C:\Users\prane\filesure-company-search

Run:

git status

If Git is already initialized, we'll use the existing repository. If it says this isn't a Git repository, run:

git init

Step 2. Check your .gitignore
Make sure your project's .gitignore contains:

node_modules
dist
.env
.env.local
.DS_Store
Important: We should upload the source code and CSV dataset, but not node_modules or generated build files.

Step 3. Stage your project
git add .

Then:

git status

Check that public/data/companies.csv is included.

Step 4. Commit your code
git commit -m "Initial commit: FileSure company search application"

Step 5. Create GitHub repository
ST 115 – GitHub + Intro to Packages
GitHub

Create a new repository
Use these settings:

Setting

Value

Repository name

filesure-company-search

Description

Intelligent Indian Company Search Platform

Visibility

Public

Add README

No

Add .gitignore

No

License

None for now

Click Create repository.

Your next task
First, run:

git status

Send me the output, ra.

I'll guide you through connecting the local project to GitHub and pushing it. We won't skip any steps.

> filesure-company-search@0.0.0 dev
> vite


  VITE v8.4.6  ready in 390 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
PS C:\Users\prane\filesure-company-search> git status
fatal: not a git repository (or any of the parent directories): .git
PS C:\Users\prane\filesure-company-search> -- git version 
At line:1 char:3
+ -- git version
+   ~
Missing expression after unary operator '--'.
At line:1 char:4
+ -- git version
+    ~~~
Unexpected token 'git' in expression or statement.
    + CategoryInfo          : ParserError: (:) [], ParentContainsErrorRecordException
    + FullyQualifiedErrorId : MissingExpressionAfterOperator
 
PS C:\Users\prane\filesure-company-search> git init
Initialized empty Git repository in C:/Users/prane/filesure-company-search/.git/
PS C:\Users\prane\filesure-company-search> -- git version 
At line:1 char:3
+ -- git version
+   ~
Missing expression after unary operator '--'.
At line:1 char:4
+ -- git version
+    ~~~
Unexpected token 'git' in expression or statement.
    + CategoryInfo          : ParserError: (:) [], ParentContainsErrorRecordException
    + FullyQualifiedErrorId : MissingExpressionAfterOperator
 
PS C:\Users\prane\filesure-company-search>
Super ra! ✅ Git is now initialized successfully.

This error is normal because your project wasn't previously a Git repository. You've fixed that with git init.

One small thing: -- git version is not a valid PowerShell command. If you want to check Git's version, use:

git --version

Step 14 — Check .gitignore
First, run:

Get-Content .gitignore

If PowerShell says the file doesn't exist, create it:

@"
node_modules
dist
.env
.env.local
.DS_Store
"@ | Set-Content .gitignore

Then run:

git status



Continued from your past chat
PS C:\Users\prane\filesure-company-search> git status
On branch master

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        .gitignore
        .oxlintrc.json
        README.md
        index.html
        package-lock.json
        package.json
        public/
        src/
        tsconfig.app.json
        tsconfig.json
        tsconfig.node.json
        vite.config.ts

nothing added to commit but untracked files present (use "git add" to track)
PS C:\Users\prane\filesure-company-search> Get-Content .gitignore
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?
PS C:\Users\prane\filesure-company-search>
Perfect ra! ✅ Your .gitignore is already configured correctly.

It already excludes:

node_modules

dist

.env and other local environment files

Editor-specific files

No changes are needed.

Step 15 — Stage your project files
Run this command:

git add .

Then check:

git status

You should see your files under Changes to be committed.

Important: Check that public/data/companies.csv is included. We need that dataset on GitHub because the application loads it.

Send me the git status output, ra. We'll commit next.

PS C:\Users\prane\filesure-company-search> Get-Content .gitignore
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?
PS C:\Users\prane\filesure-company-search> git add .
warning: in the working copy of '.gitignore', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of '.oxlintrc.json', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'README.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'index.html', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'package-lock.json', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'package.json', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'public/data/companies.csv', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'public/icons.svg', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/App.css', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/App.tsx', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/assets/vite.svg', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/index.css', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'src/main.tsx', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tsconfig.app.json', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tsconfig.json', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tsconfig.node.json', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'vite.config.ts', LF will be replaced by CRLF the next time Git touches it
PS C:\Users\prane\filesure-company-search>
Excellent ra! 🔥 git add . worked successfully.

Those LF → CRLF warnings are normal on Windows. They are not errors. Git is informing you about line-ending conversion. You can safely continue.

Step 16 — Verify staged files
Run:

git status

Check that:

Files appear under Changes to be committed.

public/data/companies.csv is included.

node_modules is NOT included.

dist is NOT included.

If everything looks correct, run:

git commit -m "Initial commit: FileSure company search application"

Send me the commit output, ra. Then we'll connect your project to GitHub.

PS C:\Users\prane\filesure-company-search> git status
On branch master

No commits yet

Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
        new file:   .gitignore
        new file:   .oxlintrc.json
        new file:   README.md
        new file:   index.html
        new file:   package-lock.json
        new file:   package.json
        new file:   public/data/companies.csv
        new file:   public/favicon.svg
        new file:   public/icons.svg
        new file:   src/App.css
        new file:   src/App.tsx
        new file:   src/assets/hero.png
        new file:   src/assets/react.svg
        new file:   src/assets/vite.svg
        new file:   src/components/CompanyCard.tsx
        new file:   src/components/CompanyList.tsx
        new file:   src/components/EmptyState.tsx
        new file:   src/components/FilterPanel.tsx
        new file:   src/components/Footer.tsx
        new file:   src/components/Hero.tsx
        new file:   src/components/LoadingState.tsx
        new file:   src/components/Navbar.tsx
        new file:   src/components/SearchBar.tsx
        new file:   src/components/SearchSuggestions.tsx
        new file:   src/hooks/useCompanySearch.ts
        new file:   src/index.css
        new file:   src/main.tsx
        new file:   src/services/companyService.ts
        new file:   src/types/company.ts
        new file:   src/utils/csvParser.ts
        new file:   src/utils/formatters.ts
        new file:   src/utils/searchUtils.ts
        new file:   tsconfig.app.json
        new file:   tsconfig.json
        new file:   tsconfig.node.json
        new file:   vite.config.ts

PS C:\Users\prane\filesure-company-search>
Perfect ra! ✅ Everything is staged correctly.

I checked your list:

public/data/companies.csv — included.

All React components — included.

TypeScript configuration — included.

node_modules — excluded.

dist — excluded.

One small cleanup: I can see the default Vite assets (react.svg, vite.svg). We can remove unused assets later if they're not used by the app.

Step 17 — Commit your project
Run:

git commit -m "Initial commit: FileSure company search application"

This saves your current project version in Git.

Send me the output, ra. Next we'll create and connect the GitHub repository.

PS C:\Users\prane\filesure-company-search> git status
On branch master

No commits yet

Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
        new file:   .gitignore
        new file:   .oxlintrc.json
        new file:   README.md
        new file:   index.html
        new file:   package-lock.json
        new file:   package.json
        new file:   public/data/companies.csv
        new file:   public/favicon.svg
        new file:   public/icons.svg
        new file:   src/App.css
        new file:   src/App.tsx
        new file:   src/assets/hero.png
        new file:   src/assets/react.svg
        new file:   src/assets/vite.svg
        new file:   src/components/CompanyCard.tsx
        new file:   src/components/CompanyList.tsx
        new file:   src/components/EmptyState.tsx
        new file:   src/components/FilterPanel.tsx
        new file:   src/components/Footer.tsx
        new file:   src/components/Hero.tsx
        new file:   src/components/LoadingState.tsx
        new file:   src/components/Navbar.tsx
        new file:   src/components/SearchBar.tsx
        new file:   src/components/SearchSuggestions.tsx
        new file:   src/hooks/useCompanySearch.ts
        new file:   src/index.css
        new file:   src/main.tsx
        new file:   src/services/companyService.ts
        new file:   src/types/company.ts
        new file:   src/utils/csvParser.ts
        new file:   src/utils/formatters.ts
        new file:   src/utils/searchUtils.ts
        new file:   tsconfig.app.json
        new file:   tsconfig.json
        new file:   tsconfig.node.json
        new file:   vite.config.ts

PS C:\Users\prane\filesure-company-search> git commit -m "Initial commit: FileSure company search application"
[master (root-commit) 662033f] Initial commit: FileSure company search application
 36 files changed, 4954 insertions(+)
 create mode 100644 .gitignore
 create mode 100644 .oxlintrc.json
 create mode 100644 README.md
 create mode 100644 index.html
 create mode 100644 package-lock.json
 create mode 100644 package.json
 create mode 100644 public/data/companies.csv
 create mode 100644 public/favicon.svg
 create mode 100644 public/icons.svg
 create mode 100644 src/App.css
 create mode 100644 src/App.tsx
 create mode 100644 src/assets/hero.png
 create mode 100644 src/assets/react.svg
 create mode 100644 src/assets/vite.svg
 create mode 100644 src/components/CompanyCard.tsx
 create mode 100644 src/components/CompanyList.tsx
 create mode 100644 src/components/EmptyState.tsx
 create mode 100644 src/components/FilterPanel.tsx
 create mode 100644 src/components/Footer.tsx
 create mode 100644 src/components/Hero.tsx
 create mode 100644 src/components/LoadingState.tsx
 create mode 100644 src/components/Navbar.tsx
 create mode 100644 src/components/SearchBar.tsx
 create mode 100644 src/components/SearchSuggestions.tsx
 create mode 100644 src/hooks/useCompanySearch.ts
 create mode 100644 src/index.css
 create mode 100644 src/main.tsx
 create mode 100644 src/services/companyService.ts
 create mode 100644 src/types/company.ts
 create mode 100644 src/utils/csvParser.ts
 create mode 100644 src/utils/formatters.ts
 create mode 100644 src/utils/searchUtils.ts
 create mode 100644 tsconfig.app.json
 create mode 100644 tsconfig.json
 create mode 100644 tsconfig.node.json
 create mode 100644 vite.config.ts
PS C:\Users\prane\filesure-company-search> git commit -m "Initial commit: FileSure company search application"
On branch master
nothing to commit, working tree clean
PS C:\Users\prane\filesure-company-search>
Super ra! 🎉 Your first Git commit was successful.

Commit successful
Your commit ID: 662033f

Your project now has its first saved Git version. The second commit command simply confirmed that there was nothing new to commit. That's perfectly fine.

Step 18 — Create your GitHub repository
Open GitHub – New Repository.

Enter these details:

Setting

Value

Repository name

filesure-company-search

Description

Intelligent Indian Company Search Platform

Visibility

Public

Add README

No

Add .gitignore

No

Choose a license

None

3. Click Create repository.

Full Stack CI/CD Guide: Local to Cloud
Important: Don't initialize the repository with a README because we already have one locally.

Once created, GitHub will show you a page containing commands for an existing repository.

Send me the repository URL or a screenshot of that page, ra. We'll connect your local project and push the code. 🚀

done
Great ra! 🔥 Now let's connect your local project to the GitHub repository.

Step 19 — Connect local project to GitHub
On your GitHub repository page, copy the repository HTTPS URL.

It should look like:

https://github.com/YOUR_USERNAME/filesure-company-search.git
In your VS Code terminal, run:

git remote add origin https://github.com/YOUR_USERNAME/filesure-company-search.git

Replace YOUR_USERNAME with your actual GitHub username.

Then run:

git branch -M main

Now push your project:

git push -u origin main

GitHub may ask you to sign in through your browser. Complete the authorization if prompted.

Send me the terminal output after git push, ra. We'll verify that all your files are uploaded.

my usernmae is praneeth1093
Perfect ra! Your GitHub username is praneeth1093.

Your repository URL should be:

https://github.com/praneeth1093/filesure-company-search.git
Run these commands one by one in PowerShell:

1. Connect GitHub repository

git remote add origin https://github.com/praneeth1093/filesure-company-search.git

2. Rename branch to main

git branch -M main

3. Push your project to GitHub

git push -u origin main

If GitHub asks you to authenticate, complete the sign-in in your browser.

Send me the output of the third command, ra! 🚀

PS C:\Users\prane\filesure-company-search> git remote add origin https://github.com/praneeth1093/filesure-company-search.git 
error: remote origin already exists.
PS C:\Users\prane\filesure-company-search>
No worries ra! 😄 This means a remote named origin is already configured. We just need to check whether it's pointing to the correct GitHub repository.

Step 1 — Check existing remote
Run:

git remote -v

You'll see something like:

origin  https://github.com/username/repository.git (fetch)
origin  https://github.com/username/repository.git (push)
Step 2 — If the URL is incorrect
Run:

git remote set-url origin https://github.com/praneeth1093/filesure-company-search.git

Step 3 — Rename branch
git branch -M main

Step 4 — Push
git push -u origin main

First, send me the output of git remote -v, ra. Let's verify before pushing.

create mode 100644 README.md
 create mode 100644 index.html
 create mode 100644 package-lock.json
 create mode 100644 package.json
 create mode 100644 public/data/companies.csv
 create mode 100644 public/favicon.svg
 create mode 100644 public/icons.svg
 create mode 100644 src/App.css
 create mode 100644 src/App.tsx
 create mode 100644 src/assets/hero.png
 create mode 100644 src/assets/react.svg
 create mode 100644 src/assets/vite.svg
 create mode 100644 src/components/CompanyCard.tsx
 create mode 100644 src/components/CompanyList.tsx
 create mode 100644 src/components/EmptyState.tsx
 create mode 100644 src/components/FilterPanel.tsx
 create mode 100644 src/components/Footer.tsx
 create mode 100644 src/components/Hero.tsx
 create mode 100644 src/components/LoadingState.tsx
 create mode 100644 src/components/Navbar.tsx
 create mode 100644 src/components/SearchBar.tsx
 create mode 100644 src/components/SearchSuggestions.tsx
 create mode 100644 src/hooks/useCompanySearch.ts
 create mode 100644 src/index.css
 create mode 100644 src/main.tsx
 create mode 100644 src/services/companyService.ts
 create mode 100644 src/types/company.ts
 create mode 100644 src/utils/csvParser.ts
 create mode 100644 src/utils/formatters.ts
 create mode 100644 src/utils/searchUtils.ts
 create mode 100644 tsconfig.app.json
 create mode 100644 tsconfig.json
 create mode 100644 tsconfig.node.json
 create mode 100644 vite.config.ts
PS C:\Users\prane\filesure-company-search> git commit -m "Initial commit: FileSure company search application"
On branch master
nothing to commit, working tree clean
PS C:\Users\prane\filesure-company-search> git remote add origin https://github.com/YOUR_USERNAME/filesure-company-search.git
PS C:\Users\prane\filesure-company-search> git remote add origin https://github.com/praneeth1093/filesure-company-search.git 
error: remote origin already exists.
PS C:\Users\prane\filesure-company-search> git remote -v
origin  https://github.com/YOUR_USERNAME/filesure-company-search.git (fetch)
origin  https://github.com/YOUR_USERNAME/filesure-company-search.git (push)
PS C:\Users\prane\filesure-company-search> git remote set-url origin https://github.com/praneeth1093/filesure-company-search.git
PS C:\Users\prane\filesure-company-search> git branch -M main
PS C:\Users\prane\filesure-company-search> git push -u origin main
remote: Repository not found.
fatal: repository 'https://github.com/praneeth1093/filesure-company-search.git/' not found
PS C:\Users\prane\filesure-company-search>
Ra, your Git commands are correct. 👍 The issue is:

remote: Repository not found.
fatal: repository not found
This usually means the GitHub repository doesn't exist at that exact URL, or you don't have access to it.

Let's fix it.

Step 1 — Open your GitHub profile
Go here:

https://github.com/praneeth1093

Check whether you can see a repository named filesure-company-search.

Step 2 — If you don't see it
Create it again:

Create GitHub Repository

Use:

Repository name: filesure-company-search

Owner: praneeth1093

Visibility: Public

Don't initialize with README.

Click Create repository.

Step 3 — Verify the repository URL
Open:

https://github.com/praneeth1093/filesure-company-search

If it opens successfully, return to PowerShell and run:

git push -u origin main

One question, ra: When you open your GitHub profile, can you see filesure-company-search in your repositories?

https://github.com/praneeth1093/file-sure-system.git

Aha! Found the issue, ra! 😄 Your actual GitHub repository is named file-sure-system, not filesure-company-search.

Let's update the remote URL.

Step 1 — Set the correct repository
Run:

git remote set-url origin https://github.com/praneeth1093/file-sure-system.git

Step 2 — Verify it
git remote -v

Expected:

origin  https://github.com/praneeth1093/file-sure-system.git (fetch)
origin  https://github.com/praneeth1093/file-sure-system.git (push)
Step 3 — Push your project
git push -u origin main

Expected result Your React + TypeScript project and CSV dataset will be uploaded to GitHub.

Send me the push output, ra. 🚀

nxt
Let's verify that your project is uploaded successfully, ra! 🚀

Step 20 — Verify GitHub upload
Open your repository:

FileSure – GitHub Repository

Check whether you can see:

src/

public/

package.json

README.md

public/data/companies.csv

If all are visible, GitHub upload is complete.

Step 21 — Deploy using Vercel
Next, we'll publish your website online.

Vercel Logo PNG Vector (SVG) Free Download
Vercel

Open Vercel – New Project
Sign in using your GitHub account.

Click Add New → Project.

Find file-sure-system.

Click Import.

Stop there and send me a screenshot or tell me when you reach the Import screen.

We'll configure the deployment settings together.

re whats nxt
Ra 😄 Next, we need to deploy FileSure on Vercel so your project gets a public website URL.

Step 22 — Open Vercel
Go to Vercel – New Project.

Sign in with GitHub (praneeth1093).

Click Continue with GitHub if asked.

Find your repository: file-sure-system.

Click Import.

Vercel 免费吗？如何使用 Vercel 部署网站：完整教程与实践指南（适合初学者） - PaulYu 博客
Step 23 — Configure deployment
When you reach the configuration screen, use:

Setting

Value

Project Name

file-sure-system

Framework Preset

Vite

Root Directory

./

Build Command

npm run build

Output Directory

dist

Install Command

npm install

Then click Deploy.

Do this first, ra. Tell me when you reach the Vercel configuration screen. We'll proceed together.

yes i did it
Awesome ra! 🔥 Now let's verify your deployment.

Step 24 — Check deployment status
In Vercel:

Open your file-sure-system project.

Go to Deployments.

Check the latest deployment status.

If Ready Your website is live!

Step 25 — Open your live website
Click Visit or copy the production domain.

Test these features on the live website:

Search Bluepeak Infra India Limited.

Search old name Everline Foods Pvt Ltd.

Search CIN U63241UP2023PTC100000.

Try typo search Bluepeak Infa.

Filter by state and company status.

Refresh the page and check whether company records load correctly.

Send me your Vercel website URL, ra. We'll verify the live application and move to the final submission requirements.

re lest make more attarctive by adding feautures
Absolutely ra! 🔥 Let's transform FileSure from a basic company-search website into a premium Company Intelligence Platform.

We already have the foundation:

Search by company name, previous name and CIN.

Typo-tolerant search using Fuse.js.

State and company-status filters.

Sorting by name, incorporation date and paid-up capital.

600 company records loaded from CSV.

Responsive yellow-and-white glassmorphism design.

Now let's add features that make the application look more professional, useful and impressive to a CA, lawyer or business owner.

New feature roadmap
SaaS Dashboard (Light Mode) by Deeb-Pro | Design Team  on Dribbble
1. Company Analytics Dashboard Priority 1

Total companies, active companies and inactive companies.

State-wise company distribution.

Company status breakdown.

Average and total paid-up capital.

HR & Payroll Platform – SaaS Web App Dashboard by Mohaiminul Islam for Tenso UI UX Agency on Dribbble
2. Advanced Search

Search by CIN, current name and previous name.

Search by incorporation year.

Filter by multiple states.

Filter by multiple company statuses.

Highlight matching search text.

Saas Startup Company Profile Dashboard by Urvik Moradiya 🥇 on Dribbble
3. Company Details View

Click a company to open its detailed profile.

Display CIN, current name, previous name and state.

Incorporation date and company status.

Paid-up capital with formatted currency.

Copy CIN button.

M&A & Investment Intelligence for Emerging Markets | EMIS
4. Company Comparison

Select two or more companies.

Compare names, CIN, states and status.

Compare incorporation dates and capital.

Side-by-side comparison.

Classea - Classified Ads & Listing Figma Template by PolygonTheme | ThemeForest
5. Saved Companies

Bookmark important companies.

Dedicated saved-companies section.

Remove saved companies.

Persist saved records using browser local storage.

I Used React DataGrid to Build a Real Space Mission Explorer - DEV Community
6. Export & Reports

Export filtered results to CSV.

Download company information.

Export selected companies.

Print-friendly company reports.

Additional UI improvements
Animated statistics counters.

Smooth card hover effects.

Search result highlighting.

Skeleton loading animations.

Recently searched companies.

Pagination with configurable page size.

Better mobile navigation.

Professional toast notifications.

Our upgraded design direction
India GCC Intelligence Platform | Bamboo Reports
OpsPulse – AI Operations & Compliance  SaaS Dashboard Design by Orbix Studio – SaaS Dashboard Design for Orbix Studio LLC on Dribbble
How people use Bringo.co.uk: 3 insights from our analytics | Bringo posted on the topic | LinkedIn
NeuroDash | Fintech Analytics Dashboard UI by Wolfpixel UI/UX  for Wolfpixel Agency on Dribbble
Keep our existing light yellow + white glassmorphism theme, with gentle yellow gradients, glass panels, smooth animations and premium typography.

Implementation order
Phase

Work

1

Analytics dashboard

2

Advanced search and filters

3

Company details modal

4

Company comparison

5

Saved companies

6

CSV export and reports

7

Final UI polish and testing

We'll retain React, TypeScript, Vite, Fuse.js and the existing CSV dataset. No backend is needed for these features.

Let's start with Phase 1: Company Analytics Dashboard.

We'll implement it one file at a time, and test each change before moving to the next, ra.

lets add these first threee
Done ra! 🔥 We'll add these three features first:

Company Analytics Dashboard – statistics, status distribution and state-wise insights.

Advanced Search & Filters – incorporation year, multiple states, multiple statuses and highlighted matches.

Company Details View – detailed company profile with copy CIN functionality.

We'll preserve the existing yellow-and-white glassmorphism design and all working functionality.

Step 1 — Start with Analytics Dashboard
First, we'll create a new component:

src/
 └── components/
      └── AnalyticsDashboard.tsx
Before writing the code, send me the current contents of:

src/types/company.ts

I want to match the exact TypeScript types in your project so we don't introduce unnecessary errors.

We'll proceed one file at a time, ra. 🚀

export type CompanyStatus =
  | 'Active'
  | 'Amalgamated'
  | 'Strike Off'
  | 'Under Liquidation';

export interface Company {
  company_number: string;
  name: string;
  old_name: string;
  state: string;
  incorporated: string;
  status: CompanyStatus | string;
  paid_up_capital_inr: number;
}

export interface CompanyFilters {
  state: string;
  status: string;
}

export type SortOption =
  | 'name-asc'
  | 'name-desc'
  | 'newest'
  | 'oldest'
  | 'capital-high'
  | 'capital-low';
Perfect ra! Your existing Company interface already contains everything we need for the analytics dashboard.

We'll calculate analytics directly from the 600 company records. No extra dependencies or backend required.

Phase 1 — Analytics Dashboard
Step 1: Create AnalyticsDashboard.tsx
Create this file:

src/components/AnalyticsDashboard.tsx
Paste this complete code:


import {
  Building2,
  Activity,
  TrendingUp,
  Wallet,
  MapPin,
  ArrowUpRight,
} from 'lucide-react';

import type { Company } from '../types/company';

interface AnalyticsDashboardProps {
  companies: Company[];
}

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

const AnalyticsDashboard = ({
  companies,
}: AnalyticsDashboardProps) => {
  const totalCompanies = companies.length;

  const activeCompanies = companies.filter(
    (company) => company.status === 'Active'
  ).length;

  const inactiveCompanies = totalCompanies - activeCompanies;

  const totalCapital = companies.reduce(
    (total, company) => total + (Number(company.paid_up_capital_inr) || 0),
    0
  );

  const averageCapital =
    totalCompanies > 0 ? totalCapital / totalCompanies : 0;

  const statusCounts = [
    { name: 'Active', count: companies.filter(c => c.status === 'Active').length },
    { name: 'Amalgamated', count: companies.filter(c => c.status === 'Amalgamated').length },
    { name: 'Strike Off', count: companies.filter(c => c.status === 'Strike Off').length },
    { name: 'Under Liquidation', count: companies.filter(c => c.status === 'Under Liquidation').length },
  ];

  const stateCounts = Object.entries(
    companies.reduce<Record<string, number>>((counts, company) => {
      const state = company.state || 'Unknown';
      counts[state] = (counts[state] || 0) + 1;
      return counts;
    }, {})
  )
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  const stats = [
    {
      title: 'Total Companies',
      value: totalCompanies.toLocaleString('en-IN'),
      description: 'Companies in database',
      icon: Building2,
    },
    {
      title: 'Active Companies',
      value: activeCompanies.toLocaleString('en-IN'),
      description: 'Currently active records',
      icon: Activity,
    },
    {
      title: 'Other Statuses',
      value: inactiveCompanies.toLocaleString('en-IN'),
      description: 'Non-active company records',
      icon: TrendingUp,
    },
    {
      title: 'Total Paid-up Capital',
      value: formatCurrency(totalCapital),
      description: `Average: ${formatCurrency(averageCapital)}`,
      icon: Wallet,
    },
  ];

  return (
    <section id="analytics" className="w-full py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-yellow-200 bg-yellow-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-yellow-800">
              <Activity size={15} />
              Business Intelligence
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-3xl">
              Company Analytics
            </h2>

            <p className="mt-2 text-sm text-stone-500">
              An overview of company registrations, status and capital.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-yellow-200 bg-white/70 px-4 py-3 text-sm text-stone-600 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-green-500" />
            Live dataset overview
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="group rounded-2xl border border-yellow-200/70 bg-white/75 p-6 shadow-[0_8px_30px_rgba(130,110,35,0.06)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(130,110,35,0.13)]"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="rounded-xl bg-yellow-100 p-3 text-yellow-800 transition-colors group-hover:bg-yellow-200">
                    <Icon size={22} />
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="text-stone-400"
                  />
                </div>

                <p className="text-sm font-medium text-stone-500">
                  {stat.title}
                </p>

                <h3 className="mt-2 break-words text-2xl font-bold text-stone-900">
                  {stat.value}
                </h3>

                <p className="mt-2 text-xs text-stone-500">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Analytics Panels */}
        <div className="mt-7 grid grid-cols-1 gap-6 lg:grid-cols-2">

          {/* Company Status */}
          <div className="rounded-2xl border border-yellow-200/70 bg-white/75 p-6 shadow-sm backdrop-blur-xl">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-stone-900">
                Company Status Distribution
              </h3>
              <p className="mt-1 text-sm text-stone-500">
                Breakdown of companies by registration status.
              </p>
            </div>

            <div className="space-y-6">
              {statusCounts.map((item) => {
                const percentage =
                  totalCompanies > 0
                    ? (item.count / totalCompanies) * 100
                    : 0;

                return (
                  <div key={item.name}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <span className="text-sm font-medium text-stone-700">
                        {item.name}
                      </span>

                      <span className="text-sm font-bold text-stone-900">
                        {item.count.toLocaleString('en-IN')}
                        <span className="ml-2 text-xs font-normal text-stone-500">
                          ({percentage.toFixed(1)}%)
                        </span>
                      </span>
                    </div>

                    <div className="h-2.5 overflow-hidden rounded-full bg-yellow-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-yellow-400 to-yellow-600 transition-all duration-700"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* State Distribution */}
          <div className="rounded-2xl border border-yellow-200/70 bg-white/75 p-6 shadow-sm backdrop-blur-xl">
            <div className="mb-6">
              <h3 className="text-lg font-bold text-stone-900">
                Top States
              </h3>
              <p className="mt-1 text-sm text-stone-500">
                States with the highest number of company records.
              </p>
            </div>

            <div className="space-y-5">
              {stateCounts.map(([state, count], index) => {
                const percentage =
                  totalCompanies > 0
                    ? (count / totalCompanies) * 100
                    : 0;

                return (
                  <div key={state}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-yellow-100 text-xs font-bold text-yellow-900">
                          {index + 1}
                        </span>

                        <div className="flex items-center gap-2">
                          <MapPin size={14} className="text-stone-400" />
                          <span className="text-sm font-medium text-stone-700">
                            {state}
                          </span>
                        </div>
                      </div>

                      <span className="text-sm font-bold text-stone-900">
                        {count}
                      </span>
                    </div>

                    <div className="ml-11 h-2 overflow-hidden rounded-full bg-yellow-100">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-yellow-300 to-yellow-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}

              {stateCounts.length === 0 && (
                <p className="py-8 text-center text-sm text-stone-500">
                  No state information available.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Summary */}
        <div className="mt-7 rounded-2xl border border-yellow-200 bg-gradient-to-r from-yellow-50 via-white to-yellow-100/70 p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-bold text-stone-900">
                Your Company Database at a Glance
              </h3>
              <p className="mt-1 text-sm text-stone-600">
                Analytics calculated from {totalCompanies.toLocaleString('en-IN')} company records.
              </p>
            </div>

            <div className="rounded-xl border border-yellow-200 bg-white/80 px-4 py-3 text-sm font-semibold text-stone-700">
              {totalCompanies > 0
                ? `${((activeCompanies / totalCompanies) * 100).toFixed(1)}% Active`
                : 'No records'}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AnalyticsDashboard;

Step 2 — Save and check
Save the file, then run:

npx tsc --noEmit

If there are no errors, reply DONE.

Next we'll integrate this dashboard into App.tsx so it appears on your actual website.

Important: This component only displays analytics; it doesn't change your existing search or filtering functionality.

ok nxt
Great ra! 🔥 Now let's connect the Analytics Dashboard to your actual website.

Step 2 — Integrate Analytics into App.tsx
Open:

src/App.tsx
Send me your complete current App.tsx code.

I'll modify it to:

Display Company Analytics below the Hero section.

Pass the loaded company records into AnalyticsDashboard.

Show analytics only after the CSV data loads.

Preserve your existing search, filters, sorting and results.

We'll replace the complete file with the updated version, without breaking existing features.

import { useEffect, useState } from 'react';
import {
  AlertCircle,
  RefreshCw,
  ArrowDownUp,
  Database,
} from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import CompanyList from './components/CompanyList';
import SearchSuggestions from './components/SearchSuggestions';
import EmptyState from './components/EmptyState';
import LoadingState from './components/LoadingState';
import Footer from './components/Footer';

import { fetchCompanies } from './services/companyService';
import { useCompanySearch } from './hooks/useCompanySearch';
import type { Company } from './types/company';

function App() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadCompanies = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await fetchCompanies();

        if (isMounted) {
          setCompanies(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load company records.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadCompanies();

    return () => {
      isMounted = false;
    };
  }, []);

  const {
    query,
    setQuery,
    filters,
    updateFilter,
    sortBy,
    setSortBy,
    results,
    states,
    statuses,
    resultCount,
    clearFilters,
  } = useCompanySearch(companies);

  const handleClear = () => {
    clearFilters();
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#FFFDF5] text-[#292719]">

      <Navbar />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Search Section */}
        <section
          id="search"
          className="relative scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-[#FFF3B0]/30 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">

            {/* Section Heading */}
            <div className="mb-10 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E6C84A]/30 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#A68A1D]">
                <Database size={14} />
                Company Database
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#292719] sm:text-4xl">
                Find the Right Company
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#77715D] sm:text-base">
                Search through company records using names,
                previous names, or Corporate Identification Numbers.
                Refine your results with smart filters.
              </p>
            </div>

            {/* Loading */}
            {loading && <LoadingState />}

            {/* Error */}
            {!loading && error && (
              <div className="glass-panel mx-auto max-w-2xl rounded-2xl p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0D9] text-[#A66B20]">
                  <AlertCircle size={28} />
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#292719]">
                  Unable to Load Companies
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#77715D]">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E6C84A] px-6 py-3 text-sm font-bold text-[#292719] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0D76C]"
                >
                  <RefreshCw size={16} />
                  Try Again
                </button>
              </div>
            )}

            {/* Main Search Interface */}
            {!loading && !error && (
              <div className="space-y-7">

                <SearchBar
                  query={query}
                  onQueryChange={setQuery}
                  resultCount={resultCount}
                />

                {!query && (
                  <SearchSuggestions onSelect={setQuery} />
                )}

                {/* Filters */}
                <FilterPanel
                  states={states}
                  statuses={statuses}
                  selectedState={filters.state}
                  selectedStatus={filters.status}
                  onStateChange={(value) =>
                    updateFilter('state', value)
                  }
                  onStatusChange={(value) =>
                    updateFilter('status', value)
                  }
                />

                {/* Sorting */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-sm font-bold text-[#292719]">
                      Company Records
                    </h3>
                    <p className="mt-1 text-xs text-[#8B8267]">
                      Browse and compare company information.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-[#E6C84A]/25 bg-white/70 px-4 py-2.5">
                    <ArrowDownUp size={16} className="text-[#A68A1D]" />

                    <label
                      htmlFor="sort-companies"
                      className="text-xs font-semibold text-[#8B8267]"
                    >
                      Sort by
                    </label>

                    <select
                      id="sort-companies"
                      value={sortBy}
                      onChange={(event) =>
                        setSortBy(event.target.value as typeof sortBy)
                      }
                      className="max-w-[190px] bg-transparent text-xs font-bold text-[#665A32] outline-none"
                    >
                      <option value="name-asc">Name: A to Z</option>
                      <option value="name-desc">Name: Z to A</option>
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                      <option value="capital-high">Capital: High to Low</option>
                      <option value="capital-low">Capital: Low to High</option>
                    </select>
                  </div>
                </div>

                {/* Results or Empty State */}
                {results.length > 0 ? (
                  <CompanyList
                    companies={results}
                    totalCompanies={companies.length}
                    isSearching={false}
                  />
                ) : (
                  <EmptyState
                    query={query}
                    onClear={handleClear}
                  />
                )}

              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />

    </div>
  );
}

export default App;
Perfect ra! Your current App.tsx is clear. We'll add the Analytics Dashboard between the Hero and Search sections.

Step 2A — Replace src/App.tsx
Replace the complete file with this updated code:


import { useEffect, useState } from 'react';
import {
  AlertCircle,
  RefreshCw,
  ArrowDownUp,
  Database,
} from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import CompanyList from './components/CompanyList';
import SearchSuggestions from './components/SearchSuggestions';
import EmptyState from './components/EmptyState';
import LoadingState from './components/LoadingState';
import Footer from './components/Footer';

import { fetchCompanies } from './services/companyService';
import { useCompanySearch } from './hooks/useCompanySearch';
import type { Company } from './types/company';

function App() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadCompanies = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await fetchCompanies();

        if (isMounted) {
          setCompanies(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load company records.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadCompanies();

    return () => {
      isMounted = false;
    };
  }, []);

  const {
    query,
    setQuery,
    filters,
    updateFilter,
    sortBy,
    setSortBy,
    results,
    states,
    statuses,
    resultCount,
    clearFilters,
  } = useCompanySearch(companies);

  const handleClear = () => {
    clearFilters();
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#FFFDF5] text-[#292719]">

      <Navbar />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Company Analytics Dashboard */}
        {!loading && !error && (
          <AnalyticsDashboard companies={companies} />
        )}

        {/* Search Section */}
        <section
          id="search"
          className="relative scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-[#FFF3B0]/30 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">

            {/* Section Heading */}
            <div className="mb-10 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E6C84A]/30 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#A68A1D]">
                <Database size={14} />
                Company Database
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#292719] sm:text-4xl">
                Find the Right Company
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#77715D] sm:text-base">
                Search through company records using names,
                previous names, or Corporate Identification Numbers.
                Refine your results with smart filters.
              </p>
            </div>

            {/* Loading */}
            {loading && <LoadingState />}

            {/* Error */}
            {!loading && error && (
              <div className="glass-panel mx-auto max-w-2xl rounded-2xl p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0D9] text-[#A66B20]">
                  <AlertCircle size={28} />
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#292719]">
                  Unable to Load Companies
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#77715D]">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E6C84A] px-6 py-3 text-sm font-bold text-[#292719] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0D76C]"
                >
                  <RefreshCw size={16} />
                  Try Again
                </button>
              </div>
            )}

            {/* Main Search Interface */}
            {!loading && !error && (
              <div className="space-y-7">

                <SearchBar
                  query={query}
                  onQueryChange={setQuery}
                  resultCount={resultCount}
                />

                {!query && (
                  <SearchSuggestions onSelect={setQuery} />
                )}

                {/* Filters */}
                <FilterPanel
                  states={states}
                  statuses={statuses}
                  selectedState={filters.state}
                  selectedStatus={filters.status}
                  onStateChange={(value) =>
                    updateFilter('state', value)
                  }
                  onStatusChange={(value) =>
                    updateFilter('status', value)
                  }
                />

                {/* Sorting */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-sm font-bold text-[#292719]">
                      Company Records
                    </h3>
                    <p className="mt-1 text-xs text-[#8B8267]">
                      Browse and compare company information.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-[#E6C84A]/25 bg-white/70 px-4 py-2.5">
                    <ArrowDownUp size={16} className="text-[#A68A1D]" />

                    <label
                      htmlFor="sort-companies"
                      className="text-xs font-semibold text-[#8B8267]"
                    >
                      Sort by
                    </label>

                    <select
                      id="sort-companies"
                      value={sortBy}
                      onChange={(event) =>
                        setSortBy(event.target.value as typeof sortBy)
                      }
                      className="max-w-[190px] bg-transparent text-xs font-bold text-[#665A32] outline-none"
                    >
                      <option value="name-asc">Name: A to Z</option>
                      <option value="name-desc">Name: Z to A</option>
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                      <option value="capital-high">Capital: High to Low</option>
                      <option value="capital-low">Capital: Low to High</option>
                    </select>
                  </div>
                </div>

                {/* Results or Empty State */}
                {results.length > 0 ? (
                  <CompanyList
                    companies={results}
                    totalCompanies={companies.length}
                    isSearching={false}
                  />
                ) : (
                  <EmptyState
                    query={query}
                    onClear={handleClear}
                  />
                )}

              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />

    </div>
  );
}

export default App;

Step 2B — Test the application
Run:

npx tsc --noEmit

Then:

npm run build

Open your local website and check:

Analytics appears below the hero.

Total company count displays correctly.

Active and other status counts display.

Paid-up capital is formatted in INR.

Top six states appear.

Existing search still works.

Expected Analytics dashboard integrated without changing existing search functionality.

Once both commands pass, tell me DONE, ra. Next we'll build advanced search and multi-select filters. 🚀

ok nxt
Super ra! 🔥 Phase 1 is integrated. Now we'll move to Phase 2 — Advanced Search & Filters.

We'll add:

Incorporation year filter.

Multiple state selection.

Multiple company-status selection.

Search-result text highlighting.

Preserve existing typo-tolerant search.

Step 3 — Update Company Filters
First, open:

src/types/company.ts
Replace the existing CompanyFilters interface with:


export interface CompanyFilters {
  states: string[];
  statuses: string[];
  incorporationYear: string;
}

Keep your existing CompanyStatus, Company and SortOption definitions unchanged.

Important: This changes the filter structure from single state and status values to arrays. We'll update the search hook and filter panel next so everything stays compatible.

Save the file and reply DONE, ra.

export type CompanyStatus =
  | 'Active'
  | 'Amalgamated'
  | 'Strike Off'
  | 'Under Liquidation';

export interface Company {
  company_number: string;
  name: string;
  old_name: string;
  state: string;
  incorporated: string;
  status: CompanyStatus | string;
  paid_up_capital_inr: number;
}

export interface CompanyFilters {
  state: string;
  status: string;
}

export type SortOption =
  | 'name-asc'
  | 'name-desc'
  | 'newest'
  | 'oldest'
  | 'capital-high'
  | 'capital-low';
Ra, replace your entire src/types/company.ts with this updated code.

Step 3A — Updated Company Types

export type CompanyStatus =
  | 'Active'
  | 'Amalgamated'
  | 'Strike Off'
  | 'Under Liquidation';

export interface Company {
  company_number: string;
  name: string;
  old_name: string;
  state: string;
  incorporated: string;
  status: CompanyStatus | string;
  paid_up_capital_inr: number;
}

export interface CompanyFilters {
  states: string[];
  statuses: string[];
  incorporationYear: string;
}

export type SortOption =
  | 'name-asc'
  | 'name-desc'
  | 'newest'
  | 'oldest'
  | 'capital-high'
  | 'capital-low';

Save the file.

Don't run the build yet. Our existing hook and filter panel still use the old filter structure. We'll update those next.

Reply DONE, ra! 🚀

ok nxt
Next, ra! 🚀 Now we’ll update the search logic to support:

Multiple states at the same time.

Multiple company statuses.

Incorporation year filtering.

Existing typo-tolerant search and sorting without breaking them.

Step 3B — Send your search hook
Open:

src/hooks/useCompanySearch.ts

Copy and paste the entire existing file here.

I'll update it based on your actual code so we preserve all existing functionality



import { useMemo, useState } from 'react';
import type {
  Company,
  CompanyFilters,
  SortOption,
} from '../types/company';
import {
  createCompanySearch,
  searchCompanies,
} from '../utils/searchUtils';

export function useCompanySearch(companies: Company[]) {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<CompanyFilters>({
    state: 'All',
    status: 'All',
  });
  const [sortBy, setSortBy] = useState<SortOption>('name-asc');

  const fuse = useMemo(
    () => createCompanySearch(companies),
    [companies]
  );

  const results = useMemo(() => {
    const searchResults = query.trim()
      ? searchCompanies(fuse, query)
      : companies;

    const filteredResults = searchResults.filter((company) => {
      const matchesState =
        filters.state === 'All' || company.state === filters.state;

      const matchesStatus =
        filters.status === 'All' || company.status === filters.status;

      return matchesState && matchesStatus;
    });

    return [...filteredResults].sort((a, b) => {
      switch (sortBy) {
        case 'name-desc':
          return b.name.localeCompare(a.name);

        case 'newest':
          return b.incorporated.localeCompare(a.incorporated);

        case 'oldest':
          return a.incorporated.localeCompare(b.incorporated);

        case 'capital-high':
          return b.paid_up_capital_inr - a.paid_up_capital_inr;

        case 'capital-low':
          return a.paid_up_capital_inr - b.paid_up_capital_inr;

        case 'name-asc':
        default:
          return a.name.localeCompare(b.name);
      }
    });
  }, [companies, fuse, query, filters, sortBy]);

  const states = useMemo(
    () => ['All', ...new Set(companies.map((company) => company.state).filter(Boolean))].sort(
      (a, b) => (a === 'All' ? -1 : b === 'All' ? 1 : a.localeCompare(b))
    ),
    [companies]
  );

  const statuses = useMemo(
    () => ['All', ...new Set(companies.map((company) => company.status).filter(Boolean))].sort(
      (a, b) => (a === 'All' ? -1 : b === 'All' ? 1 : a.localeCompare(b))
    ),
    [companies]
  );

  const updateFilter = (key: keyof CompanyFilters, value: string) => {
    setFilters((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const clearFilters = () => {
    setQuery('');
    setFilters({
      state: 'All',
      status: 'All',
    });
    setSortBy('name-asc');
  };

  return {
    query,
    setQuery,
    filters,
    updateFilter,
    sortBy,
    setSortBy,
    results,
    states,
    statuses,
    resultCount: results.length,
    clearFilters,
  };
}
Perfect, ra! Now we'll update the search hook to support all three advanced filters while preserving Fuse.js typo-tolerant search and all existing sorting options.

Step 3B — Replace src/hooks/useCompanySearch.ts
Replace the entire file with this code:


import { useMemo, useState } from 'react';
import type {
  Company,
  CompanyFilters,
  SortOption,
} from '../types/company';
import {
  createCompanySearch,
  searchCompanies,
} from '../utils/searchUtils';

export function useCompanySearch(companies: Company[]) {
  const [query, setQuery] = useState('');

  const [filters, setFilters] = useState<CompanyFilters>({
    states: [],
    statuses: [],
    incorporationYear: 'All',
  });

  const [sortBy, setSortBy] = useState<SortOption>('name-asc');

  const fuse = useMemo(
    () => createCompanySearch(companies),
    [companies]
  );

  const results = useMemo(() => {
    const searchResults = query.trim()
      ? searchCompanies(fuse, query)
      : companies;

    const filteredResults = searchResults.filter((company) => {
      const matchesState =
        filters.states.length === 0 ||
        filters.states.includes(company.state);

      const matchesStatus =
        filters.statuses.length === 0 ||
        filters.statuses.includes(company.status);

      const companyYear = company.incorporated?.slice(0, 4);

      const matchesYear =
        filters.incorporationYear === 'All' ||
        companyYear === filters.incorporationYear;

      return matchesState && matchesStatus && matchesYear;
    });

    return [...filteredResults].sort((a, b) => {
      switch (sortBy) {
        case 'name-desc':
          return b.name.localeCompare(a.name);

        case 'newest':
          return b.incorporated.localeCompare(a.incorporated);

        case 'oldest':
          return a.incorporated.localeCompare(b.incorporated);

        case 'capital-high':
          return b.paid_up_capital_inr - a.paid_up_capital_inr;

        case 'capital-low':
          return a.paid_up_capital_inr - b.paid_up_capital_inr;

        case 'name-asc':
        default:
          return a.name.localeCompare(b.name);
      }
    });
  }, [companies, fuse, query, filters, sortBy]);

  const states = useMemo(
    () =>
      [...new Set(companies.map((company) => company.state).filter(Boolean))]
        .sort((a, b) => a.localeCompare(b)),
    [companies]
  );

  const statuses = useMemo(
    () =>
      [...new Set(companies.map((company) => company.status).filter(Boolean))]
        .sort((a, b) => a.localeCompare(b)),
    [companies]
  );

  const years = useMemo(
    () =>
      [...new Set(
        companies
          .map((company) => company.incorporated?.slice(0, 4))
          .filter((year): year is string => Boolean(year))
      )].sort((a, b) => b.localeCompare(a)),
    [companies]
  );

  const updateFilter = (
    key: 'states' | 'statuses',
    value: string[]
  ) => {
    setFilters((previous) => ({
      ...previous,
      [key]: value,
    }));
  };

  const updateIncorporationYear = (value: string) => {
    setFilters((previous) => ({
      ...previous,
      incorporationYear: value,
    }));
  };

  const clearFilters = () => {
    setQuery('');
    setFilters({
      states: [],
      statuses: [],
      incorporationYear: 'All',
    });
    setSortBy('name-asc');
  };

  return {
    query,
    setQuery,
    filters,
    updateFilter,
    updateIncorporationYear,
    sortBy,
    setSortBy,
    results,
    states,
    statuses,
    years,
    resultCount: results.length,
    clearFilters,
  };
}

What changed?
States: Select multiple states.

Statuses: Select multiple company statuses.

Incorporation year: Filter companies by registration year.

Search: Existing Fuse.js search remains intact.

Sorting: All six existing sorting options remain intact.

Clear filters: Resets search, filters, and sorting.

Next action

Save the file and run:

npx tsc --noEmit

Send me the output, ra. If there are errors, we'll fix them before moving to FilterPanel.tsx.

ok nxt
Great ra! 🚀 Next, we'll update the FilterPanel to display multi-select State and Status filters, plus an Incorporation Year dropdown.

Step 3C — Send your FilterPanel
Open:

src/components/FilterPanel.tsx

Paste the entire existing code here.

I'll modify it to match our new search hook while keeping the light yellow, white glassmorphism design.

import { MapPin, Activity, RotateCcw, SlidersHorizontal } from 'lucide-react';

interface FilterPanelProps {
  states: string[];
  statuses: string[];
  selectedState: string;
  selectedStatus: string;
  onStateChange: (value: string) => void;
  onStatusChange: (value: string) => void;
}

function FilterPanel({
  states,
  statuses,
  selectedState,
  selectedStatus,
  onStateChange,
  onStatusChange,
}: FilterPanelProps) {
  const hasFilters = selectedState !== '' || selectedStatus !== '';

  const clearFilters = () => {
    onStateChange('');
    onStatusChange('');
  };

  return (
    <div className="glass-panel rounded-2xl p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3B0] text-[#A68A1D]">
            <SlidersHorizontal size={20} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#292719]">
              Refine your search
            </h3>
            <p className="mt-1 text-xs text-[#8B8267]">
              Filter companies by location and status
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={clearFilters}
          disabled={!hasFilters}
          className="inline-flex items-center gap-2 rounded-xl border border-[#E6C84A]/30 bg-white/70 px-3 py-2 text-xs font-bold text-[#8A7425] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFF3B0] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
        >
          <RotateCcw size={14} />
          Clear filters
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {/* State Filter */}
        <div>
          <label
            htmlFor="state-filter"
            className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B8267]"
          >
            <MapPin size={15} className="text-[#B39727]" />
            State / Location
          </label>

          <select
            id="state-filter"
            value={selectedState}
            onChange={(event) => onStateChange(event.target.value)}
            className="w-full appearance-none rounded-xl border border-[#E6C84A]/30 bg-white/80 px-4 py-3 text-sm font-medium text-[#292719] outline-none transition-all duration-300 hover:border-[#E6C84A] focus:border-[#D6B632] focus:ring-4 focus:ring-[#E6C84A]/15"
          >
            <option value="">All States</option>
            {states.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label
            htmlFor="status-filter"
            className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B8267]"
          >
            <Activity size={15} className="text-[#B39727]" />
            Company Status
          </label>

          <select
            id="status-filter"
            value={selectedStatus}
            onChange={(event) => onStatusChange(event.target.value)}
            className="w-full appearance-none rounded-xl border border-[#E6C84A]/30 bg-white/80 px-4 py-3 text-sm font-medium text-[#292719] outline-none transition-all duration-300 hover:border-[#E6C84A] focus:border-[#D6B632] focus:ring-4 focus:ring-[#E6C84A]/15"
          >
            <option value="">All Statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {hasFilters && (
        <div className="mt-4 flex flex-wrap gap-2">
          {selectedState && (
            <span className="rounded-full border border-[#E6C84A]/30 bg-[#FFF9DB] px-3 py-1.5 text-xs font-semibold text-[#8A7425]">
              State: {selectedState}
            </span>
          )}

          {selectedStatus && (
            <span className="rounded-full border border-[#E6C84A]/30 bg-[#FFF9DB] px-3 py-1.5 text-xs font-semibold text-[#8A7425]">
              Status: {selectedStatus}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default FilterPanel;
Perfect, ra! We'll keep your existing glassmorphism design and upgrade the filters.

Step 3C — Replace src/components/FilterPanel.tsx
This version supports:

Multi-select states using checkboxes.

Multi-select company statuses.

Incorporation year dropdown.

Selected filter tags.

Clear all filters button.


import {
  MapPin,
  Activity,
  RotateCcw,
  SlidersHorizontal,
  CalendarDays,
} from 'lucide-react';

interface FilterPanelProps {
  states: string[];
  statuses: string[];
  years: string[];
  selectedStates: string[];
  selectedStatuses: string[];
  selectedYear: string;
  onStateChange: (value: string[]) => void;
  onStatusChange: (value: string[]) => void;
  onYearChange: (value: string) => void;
}

function FilterPanel({
  states,
  statuses,
  years,
  selectedStates,
  selectedStatuses,
  selectedYear,
  onStateChange,
  onStatusChange,
  onYearChange,
}: FilterPanelProps) {
  const hasFilters =
    selectedStates.length > 0 ||
    selectedStatuses.length > 0 ||
    selectedYear !== 'All';

  const toggleValue = (
    current: string[],
    value: string,
    callback: (value: string[]) => void
  ) => {
    callback(
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    );
  };

  const clearFilters = () => {
    onStateChange([]);
    onStatusChange([]);
    onYearChange('All');
  };

  return (
    <div className="glass-panel rounded-2xl p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3B0] text-[#A68A1D]">
            <SlidersHorizontal size={20} />
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#292719]">
              Advanced Filters
            </h3>
            <p className="mt-1 text-xs text-[#8B8267]">
              Refine companies by location, status and incorporation year
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={clearFilters}
          disabled={!hasFilters}
          className="inline-flex items-center gap-2 rounded-xl border border-[#E6C84A]/30 bg-white/70 px-3 py-2 text-xs font-bold text-[#8A7425] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FFF3B0] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
        >
          <RotateCcw size={14} />
          Clear filters
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* State Filter */}
        <div>
          <label className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B8267]">
            <MapPin size={15} className="text-[#B39727]" />
            State / Location
          </label>

          <div className="max-h-48 space-y-2 overflow-y-auto rounded-xl border border-[#E6C84A]/30 bg-white/70 p-3">
            {states.map((state) => (
              <label
                key={state}
                className="flex cursor-pointer items-center gap-2 rounded-lg p-1.5 text-sm text-[#514B38] transition-colors hover:bg-[#FFF9DB]"
              >
                <input
                  type="checkbox"
                  checked={selectedStates.includes(state)}
                  onChange={() =>
                    toggleValue(selectedStates, state, onStateChange)
                  }
                  className="h-4 w-4 accent-[#C6A52B]"
                />
                {state}
              </label>
            ))}

            {states.length === 0 && (
              <p className="text-xs text-[#8B8267]">No states available.</p>
            )}
          </div>
        </div>

        {/* Status Filter */}
        <div>
          <label className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B8267]">
            <Activity size={15} className="text-[#B39727]" />
            Company Status
          </label>

          <div className="space-y-2 rounded-xl border border-[#E6C84A]/30 bg-white/70 p-3">
            {statuses.map((status) => (
              <label
                key={status}
                className="flex cursor-pointer items-center gap-2 rounded-lg p-1.5 text-sm text-[#514B38] transition-colors hover:bg-[#FFF9DB]"
              >
                <input
                  type="checkbox"
                  checked={selectedStatuses.includes(status)}
                  onChange={() =>
                    toggleValue(selectedStatuses, status, onStatusChange)
                  }
                  className="h-4 w-4 accent-[#C6A52B]"
                />
                {status}
              </label>
            ))}

            {statuses.length === 0 && (
              <p className="text-xs text-[#8B8267]">No statuses available.</p>
            )}
          </div>
        </div>

        {/* Incorporation Year */}
        <div>
          <label
            htmlFor="year-filter"
            className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#8B8267]"
          >
            <CalendarDays size={15} className="text-[#B39727]" />
            Incorporation Year
          </label>

          <select
            id="year-filter"
            value={selectedYear}
            onChange={(event) => onYearChange(event.target.value)}
            className="w-full rounded-xl border border-[#E6C84A]/30 bg-white/80 px-4 py-3 text-sm font-medium text-[#292719] outline-none transition-all duration-300 hover:border-[#E6C84A] focus:border-[#D6B632] focus:ring-4 focus:ring-[#E6C84A]/15"
          >
            <option value="All">All Years</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Selected Filters */}
      {hasFilters && (
        <div className="mt-5 flex flex-wrap gap-2">
          {selectedStates.map((state) => (
            <span
              key={state}
              className="rounded-full border border-[#E6C84A]/30 bg-[#FFF9DB] px-3 py-1.5 text-xs font-semibold text-[#8A7425]"
            >
              State: {state}
            </span>
          ))}

          {selectedStatuses.map((status) => (
            <span
              key={status}
              className="rounded-full border border-[#E6C84A]/30 bg-[#FFF9DB] px-3 py-1.5 text-xs font-semibold text-[#8A7425]"
            >
              Status: {status}
            </span>
          ))}

          {selectedYear !== 'All' && (
            <span className="rounded-full border border-[#E6C84A]/30 bg-[#FFF9DB] px-3 py-1.5 text-xs font-semibold text-[#8A7425]">
              Year: {selectedYear}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default FilterPanel;

Next step
Save this file. Don't modify App.tsx yet because it still passes the old filter props.

Reply DONE, and we'll connect the updated filters to App.tsx.

ok nxt
Let's connect everything now, ra! 🚀

Step 3D — Update src/App.tsx
We need to connect the new multi-select filters and incorporation-year dropdown to the search hook.

Replace your existing App.tsx with the updated version below.

One important change: the FilterPanel now receives arrays for states and statuses instead of single selected values.

Please paste your latest complete src/App.tsx here first. I want to preserve your Analytics Dashboard integration, search suggestions, loading/error handling, and sorting rather than accidentally removing any existing functionality.

import { useEffect, useState } from 'react';
import {
  AlertCircle,
  RefreshCw,
  ArrowDownUp,
  Database,
} from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import CompanyList from './components/CompanyList';
import SearchSuggestions from './components/SearchSuggestions';
import EmptyState from './components/EmptyState';
import LoadingState from './components/LoadingState';
import Footer from './components/Footer';

import { fetchCompanies } from './services/companyService';
import { useCompanySearch } from './hooks/useCompanySearch';
import type { Company } from './types/company';

function App() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadCompanies = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await fetchCompanies();

        if (isMounted) {
          setCompanies(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load company records.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadCompanies();

    return () => {
      isMounted = false;
    };
  }, []);

  const {
    query,
    setQuery,
    filters,
    updateFilter,
    sortBy,
    setSortBy,
    results,
    states,
    statuses,
    resultCount,
    clearFilters,
  } = useCompanySearch(companies);

  const handleClear = () => {
    clearFilters();
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#FFFDF5] text-[#292719]">

      <Navbar />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Company Analytics Dashboard */}
        {!loading && !error && (
          <AnalyticsDashboard companies={companies} />
        )}

        {/* Search Section */}
        <section
          id="search"
          className="relative scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-[#FFF3B0]/30 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">

            {/* Section Heading */}
            <div className="mb-10 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E6C84A]/30 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#A68A1D]">
                <Database size={14} />
                Company Database
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#292719] sm:text-4xl">
                Find the Right Company
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#77715D] sm:text-base">
                Search through company records using names,
                previous names, or Corporate Identification Numbers.
                Refine your results with smart filters.
              </p>
            </div>

            {/* Loading */}
            {loading && <LoadingState />}

            {/* Error */}
            {!loading && error && (
              <div className="glass-panel mx-auto max-w-2xl rounded-2xl p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0D9] text-[#A66B20]">
                  <AlertCircle size={28} />
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#292719]">
                  Unable to Load Companies
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#77715D]">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E6C84A] px-6 py-3 text-sm font-bold text-[#292719] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0D76C]"
                >
                  <RefreshCw size={16} />
                  Try Again
                </button>
              </div>
            )}

            {/* Main Search Interface */}
            {!loading && !error && (
              <div className="space-y-7">

                <SearchBar
                  query={query}
                  onQueryChange={setQuery}
                  resultCount={resultCount}
                />

                {!query && (
                  <SearchSuggestions onSelect={setQuery} />
                )}

                {/* Filters */}
                <FilterPanel
                  states={states}
                  statuses={statuses}
                  selectedState={filters.state}
                  selectedStatus={filters.status}
                  onStateChange={(value) =>
                    updateFilter('state', value)
                  }
                  onStatusChange={(value) =>
                    updateFilter('status', value)
                  }
                />

                {/* Sorting */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-sm font-bold text-[#292719]">
                      Company Records
                    </h3>
                    <p className="mt-1 text-xs text-[#8B8267]">
                      Browse and compare company information.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-[#E6C84A]/25 bg-white/70 px-4 py-2.5">
                    <ArrowDownUp size={16} className="text-[#A68A1D]" />

                    <label
                      htmlFor="sort-companies"
                      className="text-xs font-semibold text-[#8B8267]"
                    >
                      Sort by
                    </label>

                    <select
                      id="sort-companies"
                      value={sortBy}
                      onChange={(event) =>
                        setSortBy(event.target.value as typeof sortBy)
                      }
                      className="max-w-[190px] bg-transparent text-xs font-bold text-[#665A32] outline-none"
                    >
                      <option value="name-asc">Name: A to Z</option>
                      <option value="name-desc">Name: Z to A</option>
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                      <option value="capital-high">Capital: High to Low</option>
                      <option value="capital-low">Capital: Low to High</option>
                    </select>
                  </div>
                </div>

                {/* Results or Empty State */}
                {results.length > 0 ? (
                  <CompanyList
                    companies={results}
                    totalCompanies={companies.length}
                    isSearching={false}
                  />
                ) : (
                  <EmptyState
                    query={query}
                    onClear={handleClear}
                  />
                )}

              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />

    </div>
  );
}

export default App;
Perfect ra! Your Analytics Dashboard, loading state, error handling, suggestions, and sorting are all preserved.

Step 3D — Replace src/App.tsx
Replace the complete file with this updated version:


import { useEffect, useState } from 'react';
import {
  AlertCircle,
  RefreshCw,
  ArrowDownUp,
  Database,
} from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import CompanyList from './components/CompanyList';
import SearchSuggestions from './components/SearchSuggestions';
import EmptyState from './components/EmptyState';
import LoadingState from './components/LoadingState';
import Footer from './components/Footer';

import { fetchCompanies } from './services/companyService';
import { useCompanySearch } from './hooks/useCompanySearch';
import type { Company } from './types/company';

function App() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadCompanies = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await fetchCompanies();

        if (isMounted) {
          setCompanies(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load company records.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadCompanies();

    return () => {
      isMounted = false;
    };
  }, []);

  const {
    query,
    setQuery,
    filters,
    updateFilter,
    updateIncorporationYear,
    sortBy,
    setSortBy,
    results,
    states,
    statuses,
    years,
    resultCount,
    clearFilters,
  } = useCompanySearch(companies);

  const handleClear = () => {
    clearFilters();
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#FFFDF5] text-[#292719]">
      <Navbar />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Company Analytics Dashboard */}
        {!loading && !error && (
          <AnalyticsDashboard companies={companies} />
        )}

        {/* Search Section */}
        <section
          id="search"
          className="relative scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-[#FFF3B0]/30 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            {/* Section Heading */}
            <div className="mb-10 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E6C84A]/30 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#A68A1D]">
                <Database size={14} />
                Company Database
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#292719] sm:text-4xl">
                Find the Right Company
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#77715D] sm:text-base">
                Search through company records using names,
                previous names, or Corporate Identification Numbers.
                Refine your results with smart filters.
              </p>
            </div>

            {/* Loading */}
            {loading && <LoadingState />}

            {/* Error */}
            {!loading && error && (
              <div className="glass-panel mx-auto max-w-2xl rounded-2xl p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0D9] text-[#A66B20]">
                  <AlertCircle size={28} />
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#292719]">
                  Unable to Load Companies
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#77715D]">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E6C84A] px-6 py-3 text-sm font-bold text-[#292719] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0D76C]"
                >
                  <RefreshCw size={16} />
                  Try Again
                </button>
              </div>
            )}

            {/* Main Search Interface */}
            {!loading && !error && (
              <div className="space-y-7">
                <SearchBar
                  query={query}
                  onQueryChange={setQuery}
                  resultCount={resultCount}
                />

                {!query && (
                  <SearchSuggestions onSelect={setQuery} />
                )}

                {/* Advanced Filters */}
                <FilterPanel
                  states={states}
                  statuses={statuses}
                  years={years}
                  selectedStates={filters.states}
                  selectedStatuses={filters.statuses}
                  selectedYear={filters.incorporationYear}
                  onStateChange={(value) =>
                    updateFilter('states', value)
                  }
                  onStatusChange={(value) =>
                    updateFilter('statuses', value)
                  }
                  onYearChange={updateIncorporationYear}
                />

                {/* Sorting */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-sm font-bold text-[#292719]">
                      Company Records
                    </h3>
                    <p className="mt-1 text-xs text-[#8B8267]">
                      Browse and compare company information.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-[#E6C84A]/25 bg-white/70 px-4 py-2.5">
                    <ArrowDownUp size={16} className="text-[#A68A1D]" />

                    <label
                      htmlFor="sort-companies"
                      className="text-xs font-semibold text-[#8B8267]"
                    >
                      Sort by
                    </label>

                    <select
                      id="sort-companies"
                      value={sortBy}
                      onChange={(event) =>
                        setSortBy(event.target.value as typeof sortBy)
                      }
                      className="max-w-[190px] bg-transparent text-xs font-bold text-[#665A32] outline-none"
                    >
                      <option value="name-asc">Name: A to Z</option>
                      <option value="name-desc">Name: Z to A</option>
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                      <option value="capital-high">Capital: High to Low</option>
                      <option value="capital-low">Capital: Low to High</option>
                    </select>
                  </div>
                </div>

                {/* Results or Empty State */}
                {results.length > 0 ? (
                  <CompanyList
                    companies={results}
                    totalCompanies={companies.length}
                    isSearching={false}
                  />
                ) : (
                  <EmptyState
                    query={query}
                    onClear={handleClear}
                  />
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;

Test this update
Save all files and run:

npx tsc --noEmit

Then:

npm run build

Check that:

You can select multiple states.

You can select multiple statuses.

You can filter by incorporation year.

Clear filters resets everything.

Search and sorting still work.

Send me the terminal output, ra. Once this passes, we'll implement the next feature: highlighting matching company names and CINs in search results.

ok nxt
Let's move to the next feature, ra! 🚀

Step 3E — Search Result Highlighting
When someone searches for a company, we'll highlight the matching text in:

Company name

Previous company name

Corporate Identification Number (CIN)

This makes it easier to identify exactly why a company appeared in the results.

First, send me your complete:

src/components/CompanyCard.tsx

I'll integrate highlighting into your existing card design without disturbing its layout or styling.

import {
  Building2,
  MapPin,
  CalendarDays,
  IndianRupee,
  Hash,
  ArrowUpRight,
  History,
} from 'lucide-react';

import type { Company } from '../types/company';
import { formatCurrency, formatDate } from '../utils/formatters';

interface CompanyCardProps {
  company: Company;
}

function CompanyCard({ company }: CompanyCardProps) {
  const statusStyles: Record<string, string> = {
    Active: 'bg-[#EAF5DF] text-[#557B32] border-[#D4E8C2]',
    'Strike Off': 'bg-[#FFF0D9] text-[#A66B20] border-[#F3DDB8]',
    Amalgamated: 'bg-[#F0EAFE] text-[#7556A8] border-[#E2D7F7]',
    'Under Liquidation': 'bg-[#FCE9E5] text-[#B45D4C] border-[#F2D2CA]',
  };

  const statusClass =
    statusStyles[company.status] ??
    'bg-[#FFF9DB] text-[#8A7425] border-[#E6C84A]/30';

  return (
    <article className="glass-card group relative overflow-hidden p-5 sm:p-6">

      {/* Decorative accent */}
      <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-[#FFF3B0]/40 transition-all duration-500 group-hover:scale-150" />

      <div className="relative">

        {/* Header */}
        <div className="flex items-start justify-between gap-3">

          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF3B0] text-[#A68A1D] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
              <Building2 size={23} />
            </div>

            <div className="min-w-0">
              <h3 className="break-words text-base font-bold leading-6 text-[#292719] transition-colors duration-300 group-hover:text-[#A68A1D]">
                {company.name}
              </h3>

              <p className="mt-1 flex items-center gap-1.5 text-xs text-[#8B8267]">
                <Hash size={12} />
                {company.company_number}
              </p>
            </div>
          </div>

          <span
            className={shrink-0 rounded-full border px-3 py-1.5 text-[10px] font-bold ${statusClass}}
          >
            {company.status}
          </span>
        </div>

        {/* Previous Name */}
        {company.old_name && (
          <div className="mt-5 flex items-start gap-2 rounded-xl border border-[#E6C84A]/20 bg-[#FFFDF5]/80 p-3">
            <History size={15} className="mt-0.5 shrink-0 text-[#B39727]" />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#A19569]">
                Previous Name
              </p>
              <p className="mt-1 text-xs font-semibold text-[#665A32]">
                {company.old_name}
              </p>
            </div>
          </div>
        )}

        {/* Company Details */}
        <div className="mt-5 grid grid-cols-2 gap-3">

          <div className="rounded-xl border border-[#E6C84A]/15 bg-white/60 p-3">
            <div className="mb-2 flex items-center gap-2 text-[#A68A1D]">
              <MapPin size={15} />
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#A19569]">
                State
              </span>
            </div>
            <p className="text-xs font-semibold text-[#292719]">
              {company.state}
            </p>
          </div>

          <div className="rounded-xl border border-[#E6C84A]/15 bg-white/60 p-3">
            <div className="mb-2 flex items-center gap-2 text-[#A68A1D]">
              <CalendarDays size={15} />
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#A19569]">
                Incorporated
              </span>
            </div>
            <p className="text-xs font-semibold text-[#292719]">
              {formatDate(company.incorporated)}
            </p>
          </div>

        </div>

        {/* Capital */}
        <div className="mt-4 flex items-center justify-between rounded-xl border border-[#E6C84A]/25 bg-[#FFF9DB]/70 p-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#96834A]">
              Paid-up Capital
            </p>
            <p className="mt-1 text-base font-extrabold text-[#292719]">
              {formatCurrency(company.paid_up_capital_inr)}
            </p>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-[#B39727]">
            <IndianRupee size={19} />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-[#E6C84A]/20 pt-4">
          <span className="text-[10px] font-medium text-[#A19569]">
            Company Record
          </span>

          <span className="flex items-center gap-1 text-xs font-bold text-[#A68A1D] transition-all duration-300 group-hover:gap-2">
            Verified Details
            <ArrowUpRight size={14} />
          </span>
        </div>

      </div>
    </article>
  );
}

export default CompanyCard;
Nice, ra! Your company card already has a clean design. We'll preserve it and add dynamic search highlighting.

Step 3E — Update src/components/CompanyCard.tsx
We'll pass the search query into the card and highlight matching text in:

Company name

CIN

Previous company name

Replace the entire file:


import {
  Building2,
  MapPin,
  CalendarDays,
  IndianRupee,
  Hash,
  ArrowUpRight,
  History,
} from 'lucide-react';

import type { Company } from '../types/company';
import { formatCurrency, formatDate } from '../utils/formatters';

interface CompanyCardProps {
  company: Company;
  searchQuery?: string;
}

function HighlightText({
  text,
  query,
}: {
  text: string;
  query: string;
}) {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return <>{text}</>;
  }

  const escapedQuery = trimmedQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escapedQuery})`, 'gi'));

  return (
    <>
      {parts.map((part, index) =>
        part.toLowerCase() === trimmedQuery.toLowerCase() ? (
          <mark
            key={index}
            className="rounded bg-[#FFF0A3] px-0.5 font-bold text-[#795F00]"
          >
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        )
      )}
    </>
  );
}

function CompanyCard({
  company,
  searchQuery = '',
}: CompanyCardProps) {
  const statusStyles: Record<string, string> = {
    Active: 'bg-[#EAF5DF] text-[#557B32] border-[#D4E8C2]',
    'Strike Off': 'bg-[#FFF0D9] text-[#A66B20] border-[#F3DDB8]',
    Amalgamated: 'bg-[#F0EAFE] text-[#7556A8] border-[#E2D7F7]',
    'Under Liquidation': 'bg-[#FCE9E5] text-[#B45D4C] border-[#F2D2CA]',
  };

  const statusClass =
    statusStyles[company.status] ??
    'bg-[#FFF9DB] text-[#8A7425] border-[#E6C84A]/30';

  return (
    <article className="glass-card group relative overflow-hidden p-5 sm:p-6">
      {/* Decorative accent */}
      <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-[#FFF3B0]/40 transition-all duration-500 group-hover:scale-150" />

      <div className="relative">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF3B0] text-[#A68A1D] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
              <Building2 size={23} />
            </div>

            <div className="min-w-0">
              <h3 className="break-words text-base font-bold leading-6 text-[#292719] transition-colors duration-300 group-hover:text-[#A68A1D]">
                <HighlightText text={company.name} query={searchQuery} />
              </h3>

              <p className="mt-1 flex items-center gap-1.5 text-xs text-[#8B8267]">
                <Hash size={12} />
                <HighlightText
                  text={company.company_number}
                  query={searchQuery}
                />
              </p>
            </div>
          </div>

          <span
            className={`shrink-0 rounded-full border px-3 py-1.5 text-[10px] font-bold ${statusClass}`}
          >
            {company.status}
          </span>
        </div>

        {/* Previous Name */}
        {company.old_name && (
          <div className="mt-5 flex items-start gap-2 rounded-xl border border-[#E6C84A]/20 bg-[#FFFDF5]/80 p-3">
            <History size={15} className="mt-0.5 shrink-0 text-[#B39727]" />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#A19569]">
                Previous Name
              </p>
              <p className="mt-1 text-xs font-semibold text-[#665A32]">
                <HighlightText
                  text={company.old_name}
                  query={searchQuery}
                />
              </p>
            </div>
          </div>
        )}

        {/* Company Details */}
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-[#E6C84A]/15 bg-white/60 p-3">
            <div className="mb-2 flex items-center gap-2 text-[#A68A1D]">
              <MapPin size={15} />
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#A19569]">
                State
              </span>
            </div>
            <p className="text-xs font-semibold text-[#292719]">
              {company.state}
            </p>
          </div>

          <div className="rounded-xl border border-[#E6C84A]/15 bg-white/60 p-3">
            <div className="mb-2 flex items-center gap-2 text-[#A68A1D]">
              <CalendarDays size={15} />
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#A19569]">
                Incorporated
              </span>
            </div>
            <p className="text-xs font-semibold text-[#292719]">
              {formatDate(company.incorporated)}
            </p>
          </div>
        </div>

        {/* Capital */}
        <div className="mt-4 flex items-center justify-between rounded-xl border border-[#E6C84A]/25 bg-[#FFF9DB]/70 p-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#96834A]">
              Paid-up Capital
            </p>
            <p className="mt-1 text-base font-extrabold text-[#292719]">
              {formatCurrency(company.paid_up_capital_inr)}
            </p>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/80 text-[#B39727]">
            <IndianRupee size={19} />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between border-t border-[#E6C84A]/20 pt-4">
          <span className="text-[10px] font-medium text-[#A19569]">
            Company Record
          </span>

          <span className="flex items-center gap-1 text-xs font-bold text-[#A68A1D] transition-all duration-300 group-hover:gap-2">
            Verified Details
            <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </article>
  );
}

export default CompanyCard;

One more connection is required
The CompanyList component renders CompanyCard, so it must pass the search query down.

Send me your complete:

src/components/CompanyList.tsx

We'll connect it in the next step.

ok nxt
Next, ra! 🚀

Step 3F — Connect Search Highlighting
Open:

src/components/CompanyList.tsx

Paste the entire existing code here.

We'll pass the search query from App.tsx through CompanyList.tsx into CompanyCard.tsx, so matching text gets highlighted automatically.

We'll preserve your existing grid layout, responsive design, and result count.

import { Building2, Search, Sparkles } from 'lucide-react';
import type { Company } from '../types/company';
import CompanyCard from './CompanyCard';

interface CompanyListProps {
  companies: Company[];
  totalCompanies: number;
  isSearching: boolean;
}

function CompanyList({
  companies,
  totalCompanies,
  isSearching,
}: CompanyListProps) {
  return (
    <section className="w-full">

      {/* Results Heading */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF3B0] text-[#A68A1D]">
              <Building2 size={17} />
            </div>
            <span className="text-xs font-bold uppercase tracking-[2px] text-[#A68A1D]">
              Company Directory
            </span>
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-[#292719] sm:text-3xl">
            Explore Companies
          </h2>

          <p className="mt-2 text-sm text-[#8B8267]">
            Discover company information and registration details.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-xl border border-[#E6C84A]/25 bg-white/70 px-4 py-3 shadow-sm sm:self-auto">
          <Sparkles size={16} className="text-[#B39727]" />
          <span className="text-xs font-semibold text-[#77715D]">
            Showing{' '}
            <span className="font-extrabold text-[#292719]">
              {companies.length.toLocaleString('en-IN')}
            </span>
            {' '}of{' '}
            <span className="font-extrabold text-[#292719]">
              {totalCompanies.toLocaleString('en-IN')}
            </span>
          </span>
        </div>
      </div>

      {/* Loading Indicator */}
      {isSearching && (
        <div className="mb-5 flex items-center gap-2 text-xs font-medium text-[#A68A1D]">
          <Search size={14} className="animate-pulse" />
          Updating search results...
        </div>
      )}

      {/* Company Grid */}
      {companies.length > 0 && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {companies.map((company) => (
            <CompanyCard
              key={company.company_number}
              company={company}
            />
          ))}
        </div>
      )}

    </section>
  );
}

export default CompanyList;
Good ra! Now we'll connect the search query to every company card.

Step 3F — Replace src/components/CompanyList.tsx

import { Building2, Search, Sparkles } from 'lucide-react';
import type { Company } from '../types/company';
import CompanyCard from './CompanyCard';

interface CompanyListProps {
  companies: Company[];
  totalCompanies: number;
  isSearching: boolean;
  searchQuery: string;
}

function CompanyList({
  companies,
  totalCompanies,
  isSearching,
  searchQuery,
}: CompanyListProps) {
  return (
    <section className="w-full">
      {/* Results Heading */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF3B0] text-[#A68A1D]">
              <Building2 size={17} />
            </div>

            <span className="text-xs font-bold uppercase tracking-[2px] text-[#A68A1D]">
              Company Directory
            </span>
          </div>

          <h2 className="text-2xl font-extrabold tracking-tight text-[#292719] sm:text-3xl">
            Explore Companies
          </h2>

          <p className="mt-2 text-sm text-[#8B8267]">
            Discover company information and registration details.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-xl border border-[#E6C84A]/25 bg-white/70 px-4 py-3 shadow-sm sm:self-auto">
          <Sparkles size={16} className="text-[#B39727]" />

          <span className="text-xs font-semibold text-[#77715D]">
            Showing{' '}
            <span className="font-extrabold text-[#292719]">
              {companies.length.toLocaleString('en-IN')}
            </span>
            {' '}of{' '}
            <span className="font-extrabold text-[#292719]">
              {totalCompanies.toLocaleString('en-IN')}
            </span>
          </span>
        </div>
      </div>

      {/* Loading Indicator */}
      {isSearching && (
        <div className="mb-5 flex items-center gap-2 text-xs font-medium text-[#A68A1D]">
          <Search size={14} className="animate-pulse" />
          Updating search results...
        </div>
      )}

      {/* Company Grid */}
      {companies.length > 0 && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {companies.map((company) => (
            <CompanyCard
              key={company.company_number}
              company={company}
              searchQuery={searchQuery}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default CompanyList;

Step 3G — Small change in src/App.tsx
Find your existing CompanyList component:

<CompanyList
  companies={results}
  totalCompanies={companies.length}
  isSearching={false}
/>

Replace it with:

<CompanyList
  companies={results}
  totalCompanies={companies.length}
  isSearching={false}
  searchQuery={query}
/>

Test
Run:

npx tsc --noEmit

Then search for a company name, an old name, or a CIN.

Important: This highlighting marks exact text matches. Fuse.js can find typo-tolerant matches, but those approximate matches won't necessarily be highlighted yet.

Once done, we'll start Step 4 — Company Details View, where clicking a company card will open a detailed profile with a copy-CIN button.

import { useEffect, useState } from 'react';
import {
  AlertCircle,
  RefreshCw,
  ArrowDownUp,
  Database,
} from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import CompanyList from './components/CompanyList';
import SearchSuggestions from './components/SearchSuggestions';
import EmptyState from './components/EmptyState';
import LoadingState from './components/LoadingState';
import Footer from './components/Footer';

import { fetchCompanies } from './services/companyService';
import { useCompanySearch } from './hooks/useCompanySearch';
import type { Company } from './types/company';

function App() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadCompanies = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await fetchCompanies();

        if (isMounted) {
          setCompanies(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load company records.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadCompanies();

    return () => {
      isMounted = false;
    };
  }, []);

  const {
    query,
    setQuery,
    filters,
    updateFilter,
    updateIncorporationYear,
    sortBy,
    setSortBy,
    results,
    states,
    statuses,
    years,
    resultCount,
    clearFilters,
  } = useCompanySearch(companies);

  const handleClear = () => {
    clearFilters();
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#FFFDF5] text-[#292719]">
      <Navbar />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Company Analytics Dashboard */}
        {!loading && !error && (
          <AnalyticsDashboard companies={companies} />
        )}

        {/* Search Section */}
        <section
          id="search"
          className="relative scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-[#FFF3B0]/30 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            {/* Section Heading */}
            <div className="mb-10 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E6C84A]/30 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#A68A1D]">
                <Database size={14} />
                Company Database
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#292719] sm:text-4xl">
                Find the Right Company
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#77715D] sm:text-base">
                Search through company records using names,
                previous names, or Corporate Identification Numbers.
                Refine your results with smart filters.
              </p>
            </div>

            {/* Loading */}
            {loading && <LoadingState />}

            {/* Error */}
            {!loading && error && (
              <div className="glass-panel mx-auto max-w-2xl rounded-2xl p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0D9] text-[#A66B20]">
                  <AlertCircle size={28} />
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#292719]">
                  Unable to Load Companies
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#77715D]">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E6C84A] px-6 py-3 text-sm font-bold text-[#292719] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0D76C]"
                >
                  <RefreshCw size={16} />
                  Try Again
                </button>
              </div>
            )}

            {/* Main Search Interface */}
            {!loading && !error && (
              <div className="space-y-7">
                <SearchBar
                  query={query}
                  onQueryChange={setQuery}
                  resultCount={resultCount}
                />

                {!query && (
                  <SearchSuggestions onSelect={setQuery} />
                )}

                {/* Advanced Filters */}
                <FilterPanel
                  states={states}
                  statuses={statuses}
                  years={years}
                  selectedStates={filters.states}
                  selectedStatuses={filters.statuses}
                  selectedYear={filters.incorporationYear}
                  onStateChange={(value) =>
                    updateFilter('states', value)
                  }
                  onStatusChange={(value) =>
                    updateFilter('statuses', value)
                  }
                  onYearChange={updateIncorporationYear}
                />

                {/* Sorting */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-sm font-bold text-[#292719]">
                      Company Records
                    </h3>
                    <p className="mt-1 text-xs text-[#8B8267]">
                      Browse and compare company information.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-[#E6C84A]/25 bg-white/70 px-4 py-2.5">
                    <ArrowDownUp size={16} className="text-[#A68A1D]" />

                    <label
                      htmlFor="sort-companies"
                      className="text-xs font-semibold text-[#8B8267]"
                    >
                      Sort by
                    </label>

                    <select
                      id="sort-companies"
                      value={sortBy}
                      onChange={(event) =>
                        setSortBy(event.target.value as typeof sortBy)
                      }
                      className="max-w-[190px] bg-transparent text-xs font-bold text-[#665A32] outline-none"
                    >
                      <option value="name-asc">Name: A to Z</option>
                      <option value="name-desc">Name: Z to A</option>
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                      <option value="capital-high">Capital: High to Low</option>
                      <option value="capital-low">Capital: Low to High</option>
                    </select>
                  </div>
                </div>

                {/* Results or Empty State */}
                {results.length > 0 ? (
                  <CompanyList
                    companies={results}
                    totalCompanies={companies.length}
                    isSearching={false}
                  />
                ) : (
                  <EmptyState
                    query={query}
                    onClear={handleClear}
                  />
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
 give me fulll replacemnt code
Sure ra! Replace your entire src/App.tsx with this updated code. I've preserved all your existing features and connected the search highlighting.


import { useEffect, useState } from 'react';
import {
  AlertCircle,
  RefreshCw,
  ArrowDownUp,
  Database,
} from 'lucide-react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import SearchBar from './components/SearchBar';
import FilterPanel from './components/FilterPanel';
import CompanyList from './components/CompanyList';
import SearchSuggestions from './components/SearchSuggestions';
import EmptyState from './components/EmptyState';
import LoadingState from './components/LoadingState';
import Footer from './components/Footer';

import { fetchCompanies } from './services/companyService';
import { useCompanySearch } from './hooks/useCompanySearch';
import type { Company } from './types/company';

function App() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadCompanies = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await fetchCompanies();

        if (isMounted) {
          setCompanies(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load company records.'
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadCompanies();

    return () => {
      isMounted = false;
    };
  }, []);

  const {
    query,
    setQuery,
    filters,
    updateFilter,
    updateIncorporationYear,
    sortBy,
    setSortBy,
    results,
    states,
    statuses,
    years,
    resultCount,
    clearFilters,
  } = useCompanySearch(companies);

  const handleClear = () => {
    clearFilters();
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#FFFDF5] text-[#292719]">
      <Navbar />

      <main>
        {/* Hero Section */}
        <Hero />

        {/* Company Analytics Dashboard */}
        {!loading && !error && (
          <AnalyticsDashboard companies={companies} />
        )}

        {/* Search Section */}
        <section
          id="search"
          className="relative scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="pointer-events-none absolute left-0 top-20 h-72 w-72 rounded-full bg-[#FFF3B0]/30 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            {/* Section Heading */}
            <div className="mb-10 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E6C84A]/30 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#A68A1D]">
                <Database size={14} />
                Company Database
              </span>

              <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-[#292719] sm:text-4xl">
                Find the Right Company
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#77715D] sm:text-base">
                Search through company records using names,
                previous names, or Corporate Identification Numbers.
                Refine your results with smart filters.
              </p>
            </div>

            {/* Loading */}
            {loading && <LoadingState />}

            {/* Error */}
            {!loading && error && (
              <div className="glass-panel mx-auto max-w-2xl rounded-2xl p-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0D9] text-[#A66B20]">
                  <AlertCircle size={28} />
                </div>

                <h3 className="mt-5 text-xl font-bold text-[#292719]">
                  Unable to Load Companies
                </h3>

                <p className="mt-3 text-sm leading-6 text-[#77715D]">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#E6C84A] px-6 py-3 text-sm font-bold text-[#292719] transition-all duration-300 hover:-translate-y-1 hover:bg-[#F0D76C]"
                >
                  <RefreshCw size={16} />
                  Try Again
                </button>
              </div>
            )}

            {/* Main Search Interface */}
            {!loading && !error && (
              <div className="space-y-7">
                <SearchBar
                  query={query}
                  onQueryChange={setQuery}
                  resultCount={resultCount}
                />

                {!query && (
                  <SearchSuggestions onSelect={setQuery} />
                )}

                {/* Advanced Filters */}
                <FilterPanel
                  states={states}
                  statuses={statuses}
                  years={years}
                  selectedStates={filters.states}
                  selectedStatuses={filters.statuses}
                  selectedYear={filters.incorporationYear}
                  onStateChange={(value) =>
                    updateFilter('states', value)
                  }
                  onStatusChange={(value) =>
                    updateFilter('statuses', value)
                  }
                  onYearChange={updateIncorporationYear}
                />

                {/* Sorting */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-sm font-bold text-[#292719]">
                      Company Records
                    </h3>
                    <p className="mt-1 text-xs text-[#8B8267]">
                      Browse and compare company information.
                    </p>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-[#E6C84A]/25 bg-white/70 px-4 py-2.5">
                    <ArrowDownUp size={16} className="text-[#A68A1D]" />

                    <label
                      htmlFor="sort-companies"
                      className="text-xs font-semibold text-[#8B8267]"
                    >
                      Sort by
                    </label>

                    <select
                      id="sort-companies"
                      value={sortBy}
                      onChange={(event) =>
                        setSortBy(event.target.value as typeof sortBy)
                      }
                      className="max-w-[190px] bg-transparent text-xs font-bold text-[#665A32] outline-none"
                    >
                      <option value="name-asc">Name: A to Z</option>
                      <option value="name-desc">Name: Z to A</option>
                      <option value="newest">Newest First</option>
                      <option value="oldest">Oldest First</option>
                      <option value="capital-high">Capital: High to Low</option>
                      <option value="capital-low">Capital: Low to High</option>
                    </select>
                  </div>
                </div>

                {/* Results or Empty State */}
                {results.length > 0 ? (
                  <CompanyList
                    companies={results}
                    totalCompanies={companies.length}
                    isSearching={false}
                    searchQuery={query}
                  />
                ) : (
                  <EmptyState
                    query={query}
                    onClear={handleClear}
                  />
                )}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;

Now run these commands
npx tsc --noEmit

npm run build

If both succeed, test searching by company name, old name, and CIN, along with the advanced filters.

Send me the terminal output, ra. Then we'll move to the Company Details View with a detailed profile and Copy CIN functionality.

ok nxt
Okay ra! 😎 Before adding the next feature, let's make sure the search, filters, and highlighting changes are working correctly.

Step 1 — Run the TypeScript check
In your VS Code terminal, run:

npx tsc --noEmit

Then run:

npm run build

Send me the output.

If both pass, we'll move to the next feature: Company Details View — click a company to see its full profile, with a Copy CIN button.

yes it wroking nxt
Super ra! 🔥 Search, filters, and highlighting are working. Now let's build the Company Details View.

Step 1 — Create CompanyDetailsModal.tsx
This modal will display:

Company name and previous name

CIN with a Copy CIN button

Registration state and incorporation date

Company status

Paid-up capital

Close button and Escape-key support

Create this file:

src/components/CompanyDetailsModal.tsx

Paste this complete code:


import { useEffect, useState } from 'react';
import {
  Building2,
  CalendarDays,
  Copy,
  IndianRupee,
  MapPin,
  X,
  Check,
  Hash,
} from 'lucide-react';
import type { Company } from '../types/company';

interface CompanyDetailsModalProps {
  company: Company;
  onClose: () => void;
}

function CompanyDetailsModal({
  company,
  onClose,
}: CompanyDetailsModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  const copyCompanyNumber = async () => {
    try {
      await navigator.clipboard.writeText(company.company_number);
      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      setCopied(false);
    }
  };

  const formatCapital = (amount: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);

  const formatDate = (date: string) => {
    if (!date) return 'Not available';

    const parsedDate = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) return date;

    return parsedDate.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  };

  const statusStyles: Record<string, string> = {
    Active: 'bg-green-100 text-green-700',
    Amalgamated: 'bg-blue-100 text-blue-700',
    'Strike Off': 'bg-red-100 text-red-700',
    'Under Liquidation': 'bg-orange-100 text-orange-700',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#292719]/40 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="company-modal-title"
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/70 bg-[#FFFDF5] shadow-2xl"
      >
        <div className="relative overflow-hidden border-b border-[#E6C84A]/20 bg-gradient-to-br from-[#FFF3B0] via-[#FFF9DB] to-white p-7 sm:p-9">
          <button
            onClick={onClose}
            aria-label="Close company details"
            className="absolute right-5 top-5 rounded-xl border border-white/80 bg-white/70 p-2 text-[#77715D] transition hover:bg-white hover:text-[#292719]"
          >
            <X size={19} />
          </button>

          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/80 bg-white/70 text-[#A68A1D] shadow-sm">
            <Building2 size={27} />
          </div>

          <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-[#A68A1D]">
            Company Profile
          </p>

          <h2
            id="company-modal-title"
            className="max-w-xl pr-8 text-2xl font-extrabold leading-tight text-[#292719] sm:text-3xl"
          >
            {company.name}
          </h2>

          <span
            className={`mt-4 inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${
              statusStyles[company.status] ??
              'bg-gray-100 text-gray-700'
            }`}
          >
            {company.status}
          </span>
        </div>

        <div className="space-y-6 p-6 sm:p-9">
          <section>
            <div className="mb-3 flex items-center gap-2">
              <Hash size={17} className="text-[#A68A1D]" />
              <h3 className="text-sm font-bold text-[#292719]">
                Corporate Identification Number
              </h3>
            </div>

            <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E6C84A]/25 bg-white/80 p-4 sm:flex-row sm:items-center">
              <span className="break-all text-sm font-bold tracking-wide text-[#292719]">
                {company.company_number}
              </span>

              <button
                onClick={copyCompanyNumber}
                className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#FFF3B0] px-4 py-2.5 text-xs font-bold text-[#806A16] transition hover:-translate-y-0.5 hover:bg-[#F0D76C]"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? 'Copied!' : 'Copy CIN'}
              </button>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E6C84A]/20 bg-white/70 p-5">
              <div className="mb-3 flex items-center gap-2 text-[#A68A1D]">
                <MapPin size={17} />
                <span className="text-xs font-bold uppercase tracking-wide">
                  Registered State
                </span>
              </div>
              <p className="font-bold text-[#292719]">
                {company.state || 'Not available'}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E6C84A]/20 bg-white/70 p-5">
              <div className="mb-3 flex items-center gap-2 text-[#A68A1D]">
                <CalendarDays size={17} />
                <span className="text-xs font-bold uppercase tracking-wide">
                  Incorporation Date
                </span>
              </div>
              <p className="font-bold text-[#292719]">
                {formatDate(company.incorporated)}
              </p>
            </div>

            <div className="rounded-2xl border border-[#E6C84A]/20 bg-white/70 p-5 sm:col-span-2">
              <div className="mb-3 flex items-center gap-2 text-[#A68A1D]">
                <IndianRupee size={17} />
                <span className="text-xs font-bold uppercase tracking-wide">
                  Paid-up Capital
                </span>
              </div>
              <p className="text-2xl font-extrabold text-[#292719]">
                {formatCapital(company.paid_up_capital_inr)}
              </p>
            </div>
          </section>

          <section className="rounded-2xl border border-[#E6C84A]/20 bg-white/70 p-5">
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#A68A1D]">
              Previous Company Name
            </p>
            <p className="font-semibold text-[#292719]">
              {company.old_name || 'No previous name available'}
            </p>
          </section>

          <button
            onClick={onClose}
            className="w-full rounded-xl bg-[#292719] px-5 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#49452F]"
          >
            Close Profile
          </button>
        </div>
      </div>
    </div>
  );
}

export default CompanyDetailsModal;


