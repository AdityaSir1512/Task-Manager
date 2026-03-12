# Task Manager App

A simple and intuitive task management application built with React Native and Expo. This app allows users to create, manage, and delete tasks efficiently.

## Features

- ✅ Add new tasks
- 🗑️ Delete tasks
- 📱 Cross-platform support (iOS, Android, Web)
- 🎨 Clean and modern UI
- 🔒 Safe area support for modern devices

## Technologies Used

- **React Native** - Framework for building native apps
- **Expo** - Development platform for React Native
- **React** 19.2.0
- **React Native Safe Area Context** - Handle device safe areas

## Project Structure

```
todo-app/
├── components/
│   ├── Header/
│   │   ├── Header.jsx
│   │   └── Header.style.js
│   └── TaskManager/
│       ├── TaskCard.jsx
│       ├── TaskCard.style.js
│       ├── TaskForm.jsx
│       ├── TaskForm.style.js
│       ├── TaskList.jsx
│       └── TaskList.style.js
├── assets/
├── App.js
├── App.styles.js
├── app.json
├── index.js
└── package.json
```

## Prerequisites

Before running this project, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)

## Installation

1. Clone the repository:
```bash
git clone https://github.com/username/Task-Manager.git
cd todo-app
```

2. Install dependencies:
```bash
npm install
```

## Running the App

### Start the development server:
```bash
npm start
```

### Run on specific platforms:

**iOS:**
```bash
npm run ios
```

**Android:**
```bash
npm run android
```

**Web:**
```bash
npm run web
```

## Usage

1. **Add a Task**: Use the task input form to enter a new task and click the add button
2. **Delete a Task**: Click the delete button on any task card to remove it from the list
3. **View Tasks**: All your tasks are displayed in a scrollable list

## Components

- **Header**: Displays the app title and branding
- **TaskForm**: Input form for creating new tasks
- **TaskList**: Container for displaying all tasks
- **TaskCard**: Individual task item with delete functionality

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

For any questions or suggestions, please open an issue on the GitHub repository.

---

Made with ❤️ using React Native and Expo
