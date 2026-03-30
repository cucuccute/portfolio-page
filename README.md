Personal Portfolio Website

A responsive personal portfolio built with HTML, CSS, and Vanilla JavaScript.

Features

Project Gallery: Fetches and displays projects from a backend API.

Project Details: View individual project information.

Contact Form: Submit messages to the site owner.

Responsive Design: Works on mobile, tablet, and desktop.

Dockerized: Easy deployment using Docker Compose.

Tech Stack

Frontend: Vanilla JS, CSS3, HTML5

Backend: Node.js, Express (Mock API)

Containerization: Docker, Docker Compose

Getting Started

Prerequisites

Docker and Docker Compose installed.

Running the App

Clone the repository.

Run the following command in the root directory:

docker-compose up --build


Access the website at http://localhost:3000.

API Endpoints

GET /projects: Retrieve all projects.

GET /projects/:id: Retrieve a specific project.

POST /contacts: Submit a contact message.