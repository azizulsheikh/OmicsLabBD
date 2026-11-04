# Admin Panel & Course Dialog Box Specification: OmicsLab-bd

## 1. Overview & Objective

Build a responsive **Admin Panel (Home Dashboard)** and an interactive **Course Add / Edit Modal Dialog Box** for the **OmicsLab-bd** platform. Implement all navigation items, KPI summary cards, course management controls, quick-navigation cards, and modal form fields strictly according to the layout and behavioral specifications below.

## 2. Admin Panel — Top Navigation Bar (`Navbar`)

* **Container:** Full-width horizontal navigation bar at the top of the Admin Panel.

* **Navigation Pills / Links (4 Items):**

  1. **Courses** (`/admin/courses`)

  2. **Students** (`/admin/students`)

  3. **Publications** (`/admin/publications`)

  4. **Research Team** (`/admin/research-team`)

* **Responsive Behavior:** Display as horizontal pill buttons on desktop and collapse into a clean scrollable bar or hamburger menu on mobile devices.

## 3. Main Dashboard Container (`Dashboard`)

### 3.1 User Session Header

* **Top-Left Greeting:** Display the active admin's session status at the top-left of the dashboard container:

  * Format: `Logged-In as "Name".` *(dynamically bind to the logged-in administrator's name)*.

### 3.2 Row 1: KPI / Summary Statistics Cards (3-Card Grid)

Display three structured summary cards side-by-side on desktop (stacked on mobile). Each card features a header title, a large central total count, and a subdivided bottom row showing category breakdowns:

1. **Card 1: `Courses`**

   * **Main Count (Center):** Large numeric display (e.g., `3`).

   * **Bottom Breakdown (3 Sub-Columns):**

     * **Upcoming** (with count underneath, e.g., `1`)

     * **Ongoing** (with count underneath)

     * **Completed** (with count underneath)

2. **Card 2: `Students`**

   * **Main Count (Center):** Large numeric display (e.g., `50`).

   * **Bottom Breakdown (3 Sub-Columns):**

     * **Enrolled** (`Enroll` — with count underneath)

     * **Current** (with count underneath)

     * **Alumni** (with count underneath)

3. **Card 3: `Researchers`** *(labeled `Researcher`)*

   * **Main Count (Center):** Large numeric display (e.g., `10`).

   * **Bottom Breakdown (2 Sub-Columns):**

     * **Current** (with count underneath)

     * **Completed** (with count underneath)

### 3.3 Row 2: Courses Management Section

#### Section Header Bar

* **Left:** Section title badge/heading: `Courses`

* **Right:** Primary action button (pill style with plus icon): `+ Add new course`

  * **Interaction:** Clicking `+ Add new course` opens the **Course Add Dialog Box** (see Section 4).

#### Course Cards Grid (3-Column Layout)

* Display existing courses as visual cards in a 3-column grid.

* **Individual Course Card Structure:**

  * **Upper Area:** Course thumbnail/preview, course title, starting date, seats, and status badge.

  * **Bottom Action Bar:** Divided footer inside the card containing two circular icon buttons side-by-side:

    1. **Edit Button (Left):** Circular button with a **Pencil Icon (`✎`)** and label `Edit` underneath.

       * *Interaction:* Clicking `Edit` opens the **Course Edit Dialog Box** pre-filled with that course's current data.

    2. **Delete Button (Right):** Circular button with a **Trash Bin Icon (`🗑`)** and label `Delete` underneath.

       * *Interaction:* Clicking `Delete` prompts a confirmation and removes the course card.

### 3.4 Row 3: Quick Navigation Cards (3-Column Layout)

At the bottom of the dashboard, display 3 quick-access navigation cards side-by-side:

1. **Card 1: `Students`**

   * **Header:** `Students`

   * **Body / Action:** Right arrow icon (`→`) with text `Go to` (navigates to the Students management page).

2. **Card 2: `Publications`**

   * **Header:** `Publications`

   * **Body / Action:** Right arrow icon (`→`) with text `Go to` (navigates to the Publications management page).

3. **Card 3: `Research Team`**

   * **Header:** `Research Team`

   * **Body / Action:** Right arrow icon (`→`) with text `Go to` (navigates to the Research Team management page).

## 4. Course Add & Edit Dialog Box (Modal Specification)

### 4.1 Dual-Mode Reuse (`Add` & `Edit`)

* Use the **exact same modal dialog layout** for both **Adding a New Course** and **Editing an Existing Course**:

  * **Add Mode:** Triggered by `+ Add new course`. Opens with empty input fields and header `Add New Course`.

  * **Edit Mode:** Triggered by the `Edit` (`✎`) button on any course card. Opens with the same layout, header `Edit Course`, and all fields pre-populated with the selected course's existing values.

### 4.2 Modal Form Layout & Fields

Render the modal centered on screen with a dimmed backdrop overlay and a close (`✕`) button in the top-right corner:

* **Row 1 (Full Width):**

  * **Label:** `Course Title`

  * **Input:** Full-width text input field for the course title.

* **Row 2 (Two Columns):**

  * **Left Column — `Total Classes`:**

    * **Label:** `Total Classes`

    * **Input:** Numeric/text input field for the total number of classes.

  * **Right Column — `Total Seats`:**

    * **Label:** `Total Seats`

    * **Input:** Numeric/text input field for maximum seat capacity.

* **Row 3 (Two Columns):**

  * **Left Column — `Starting Date`:**

    * **Label:** `Starting Date`

    * **Input:** Date input field with an interactive **Calendar Icon (`📅`)** inside the right edge of the box (opens a date picker).

  * **Right Column — `Last Date of Registration`:**

    * **Label:** `Last Date of Registration`

    * **Input:** Date input field with an interactive **Calendar Icon (`📅`)** inside the right edge of the box (opens a date picker).

* **Row 4 (Two Columns):**

  * **Left Column — `Course Fee`:**

    * **Label:** `Course Fee`

    * **Input:** Numeric/currency input field for the registration fee.

  * **Right Column — `Instructors`:**

    * **Label:** `Instructors`

    * **Input:** Text or multi-select input field for instructor names.

* **Row 5 (Two Columns — File Upload Controls):**

  * **Left Column — `Schedule`:**

    * **Label:** `Schedule`

    * **Control:** Styled upload container featuring an inner pill button `[ Upload ]` alongside helper text `Click to upload` (accepts PDF/DOCX/image files).

  * **Right Column — `Syllabus`:**

    * **Label:** `Syllabus`

    * **Control:** Styled upload container featuring an inner pill button `[ Upload ]` alongside helper text `Click to upload` (accepts PDF/DOCX/image files).

* **Row 6 (Two Columns or Stacked Multi-Line Textareas):**

  * **Field 1 — `Why This Course`:**

    * **Label:** `Why This Course`

    * **Input:** Multi-line textarea or rich-text input describing the key objectives and benefits of the course.

  * **Field 2 — `For Whom This Course`:**

    * **Label:** `For Whom This Course`

    * **Input:** Multi-line textarea or rich-text input describing the target audience and prerequisites.
* **Row 7 (One Column Image upload for thumbnail):**
 * **Label:** `Thumbnail`

    * **Control:** Styled upload container featuring an inner pill button `[ Upload ]` alongside helper text `Click to upload` (accepts jpeg/jpg/png files

* **Modal Footer (Centered Action):**

  * **Button:** Centered rounded pill button labeled `Save`.

  * **Behavior:** Validates the inputs, saves/updates the course in state (or database), closes the modal, and updates the Course Cards Grid and KPI counter immediately.