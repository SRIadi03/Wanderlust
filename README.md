# Wanderlust — Property Rental Platform (Phase 1)

A full-stack Airbnb-style property listing web application built with Node.js, Express, MongoDB, Mongoose, and EJS, following modular MVC structure and RESTful routing.

## Features (Phase 1)
- **Full Listings CRUD:** Complete 7 standard RESTful routes (Index, Show, New, Create, Edit, Update, Delete).
- **Database Integration:** MongoDB + Mongoose ODM with a structured `Listing` schema and standalone mock data seeding script (`init/index.js`).
- **HTTP Method Emulation:** `PUT` and `DELETE` handling from HTML forms via `method-override`.
- **Reusable Layout Architecture:** `ejs-mate` master boilerplate layout (`boilerplate.ejs`) with shared Navbar and sticky-bottom Footer partials.
- **Responsive UI:** Bootstrap 5 card grid, aspect-ratio image scaling (`4:3` cards, `16:9` detail view), and responsive Create/Edit forms.

## Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Templating:** EJS, `ejs-mate`
- **Styling:** Bootstrap 5, Custom CSS
- **Utilities:** `method-override`

## REST API Endpoints
| Method | Route | Purpose |
|---|---|---|
| `GET` | `/listings` | View all listings |
| `GET` | `/listings/new` | Render form to create a new listing |
| `POST` | `/listings` | Save new listing and redirect |
| `GET` | `/listings/:id` | View details of a specific listing |
| `GET` | `/listings/:id/edit` | Render pre-filled edit form |
| `PUT` | `/listings/:id` | Update listing and redirect |
| `DELETE` | `/listings/:id` | Delete listing and redirect |

## How to Run Locally
1. Clone the repository and enter the folder:
   ```bash
   git clone <REPO_URL>
   cd wanderlust