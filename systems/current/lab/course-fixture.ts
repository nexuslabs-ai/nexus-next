/** One of the lab's original course drawings, from `course-art.tsx`. */
export type CourseArtName = 'shading' | 'lettering';

export type CourseImage = { art: CourseArtName; alt: string };

export type Lesson = {
  id: string;
  number: number;
  title: string;
  minutes: number;
  progress: 'completed' | 'active' | 'upcoming';
};

export type Course = {
  id: string;
  title: string;
  category: string;
  image: CourseImage | null;
  lessons: Lesson[];
};

/**
 * Two courses in progress. The second has no image and a 90-character lesson
 * title, so the screen shows both edge cases beside the ordinary course.
 */
export const enrolledCourses: Course[] = [
  {
    id: 'light-and-shadow',
    title: 'Drawing light and shadow',
    category: 'Illustration',
    image: {
      art: 'shading',
      alt: 'A shaded sphere on ruled paper, lit from the upper left, casting a shadow to the right.',
    },
    lessons: [
      {
        id: 'seeing-values',
        number: 1,
        title: 'Seeing values',
        minutes: 8,
        progress: 'completed',
      },
      {
        id: 'shading-a-sphere',
        number: 2,
        title: 'Shading a sphere',
        minutes: 12,
        progress: 'completed',
      },
      {
        id: 'cast-shadows',
        number: 3,
        title: 'Cast shadows',
        minutes: 15,
        progress: 'active',
      },
      {
        id: 'reflected-light',
        number: 4,
        title: 'Reflected light',
        minutes: 10,
        progress: 'upcoming',
      },
      {
        id: 'still-life',
        number: 5,
        title: 'Drawing a still life',
        minutes: 20,
        progress: 'upcoming',
      },
    ],
  },
  {
    id: 'reading-rhythm',
    title: 'Reading rhythm',
    category: 'Music theory',
    image: null,
    lessons: [
      {
        id: 'the-beat',
        number: 1,
        title: 'Finding the beat',
        minutes: 6,
        progress: 'completed',
      },
      {
        id: 'note-values',
        number: 2,
        title: 'Note values',
        minutes: 9,
        progress: 'active',
      },
      {
        id: 'counting-aloud',
        number: 3,
        title:
          'Counting quarter notes, eighth notes and rests aloud before clapping the full rhythm lines',
        minutes: 14,
        progress: 'upcoming',
      },
      {
        id: 'time-signatures',
        number: 4,
        title: 'Time signatures',
        minutes: 11,
        progress: 'upcoming',
      },
    ],
  },
];

/** A course with every lesson completed. */
export const completedCourse: Course = {
  id: 'lettering-basics',
  title: 'Lettering basics',
  category: 'Lettering',
  image: {
    art: 'lettering',
    alt: 'A looping pen stroke across ruled paper, with a pencil resting below it.',
  },
  lessons: [
    {
      id: 'holding-the-pen',
      number: 1,
      title: 'Holding the pen',
      minutes: 7,
      progress: 'completed',
    },
    {
      id: 'basic-strokes',
      number: 2,
      title: 'Basic strokes',
      minutes: 12,
      progress: 'completed',
    },
    {
      id: 'joining-letters',
      number: 3,
      title: 'Joining letters',
      minutes: 16,
      progress: 'completed',
    },
  ],
};

/** The lab's screen: the enrolled courses, then the completed one. */
export const screenCourses: Course[] = [...enrolledCourses, completedCourse];

export const noCourses: Course[] = [];
