-- Create resources table
CREATE TABLE public.resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('book', 'pdf', 'video', 'docs', 'course')),
  category TEXT NOT NULL,
  link TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;

-- Allow everyone to read resources
CREATE POLICY "Resources are viewable by everyone"
ON public.resources
FOR SELECT
USING (true);

-- Create updated_at trigger function if it doesn't exist
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add trigger for updated_at
CREATE TRIGGER update_resources_updated_at
BEFORE UPDATE ON public.resources
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample data
INSERT INTO public.resources (title, description, type, category, link) VALUES
  ('React Official Documentation', 'Comprehensive guide to React with hooks, components, and best practices', 'docs', 'React', 'https://react.dev'),
  ('JavaScript: The Good Parts', 'Douglas Crockford''s guide to JavaScript best practices', 'book', 'JavaScript', 'https://www.oreilly.com/library/view/javascript-the-good/9780596517748/'),
  ('TypeScript Handbook', 'Official TypeScript documentation for language features and usage', 'docs', 'TypeScript', 'https://www.typescriptlang.org/docs/'),
  ('Tailwind CSS Documentation', 'Official guide to utility-first CSS framework Tailwind CSS', 'docs', 'CSS', 'https://tailwindcss.com/docs'),
  ('Node.js Official Documentation', 'Complete reference for Node.js runtime and APIs', 'docs', 'Node.js', 'https://nodejs.org/en/docs/'),
  ('Clean Code: A Handbook', 'Robert C. Martin''s principles for writing clean, maintainable code', 'book', 'General', 'https://www.pearson.com/us/higher-education/program/Martin-Clean-Code-A-Handbook-of-Agile-Software-Craftsmanship/PGM159171.html'),
  ('Supabase Documentation', 'Guide to using Supabase, an open-source Firebase alternative', 'docs', 'Backend', 'https://supabase.com/docs'),
  ('Git Official Documentation', 'Official Git documentation for version control', 'docs', 'Git', 'https://git-scm.com/doc'),
  ('You Don''t Know JS (Book Series)', 'Kyle Simpson''s deep dive into JavaScript fundamentals', 'book', 'JavaScript', 'https://github.com/getify/You-Dont-Know-JS'),
  ('Python Official Documentation', 'Official Python documentation for learning and reference', 'docs', 'Python', 'https://docs.python.org/3/'),
  ('FreeCodeCamp JavaScript Course', 'Interactive JavaScript course for beginners', 'course', 'JavaScript', 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/'),
  ('CSS Tricks Almanac', 'Comprehensive CSS reference for properties and techniques', 'docs', 'CSS', 'https://css-tricks.com/almanac/'),
  ('Eloquent JavaScript', 'Modern JavaScript programming book', 'book', 'JavaScript', 'https://eloquentjavascript.net/'),
  ('Next.js Documentation', 'Official guide to building apps with Next.js framework', 'docs', 'React', 'https://nextjs.org/docs'),
  ('MongoDB Documentation', 'Official MongoDB guide for NoSQL database usage', 'docs', 'Backend', 'https://www.mongodb.com/docs/'),
  ('The Odin Project', 'Free, open-source full-stack web development curriculum', 'course', 'General', 'https://www.theodinproject.com/'),
  ('Docker Documentation', 'Official guide to containerization with Docker', 'docs', 'DevOps', 'https://docs.docker.com/'),
  ('Kubernetes Tutorials', 'Official Kubernetes tutorials for container orchestration', 'docs', 'DevOps', 'https://kubernetes.io/docs/tutorials/'),
  ('MDN Web Docs', 'Mozilla''s comprehensive web development documentation', 'docs', 'General', 'https://developer.mozilla.org/en-US/'),
  ('Vue.js Guide', 'Official documentation for the Vue.js framework', 'docs', 'Vue.js', 'https://vuejs.org/guide/introduction.html'),
  ('Express.js Documentation', 'Official guide to the Express.js web framework for Node.js', 'docs', 'Node.js', 'https://expressjs.com/'),
  ('SvelteKit Documentation', 'Official guide for building apps with SvelteKit', 'docs', 'Svelte', 'https://kit.svelte.dev/docs'),
  ('PostgreSQL Documentation', 'Official documentation for the PostgreSQL database', 'docs', 'Backend', 'https://www.postgresql.org/docs/'),
  ('The Art of Computer Programming', 'Donald Knuth''s classic series on algorithms and programming', 'book', 'General', 'https://www-cs-faculty.stanford.edu/~knuth/taocp.html'),
  ('HTML5 Specification', 'W3C official HTML5 standards and specifications', 'docs', 'HTML', 'https://html.spec.whatwg.org/'),
  ('Learn Python the Hard Way', 'Zed Shaw''s practical guide to learning Python', 'book', 'Python', 'https://learnpythonthehardway.org/'),
  ('GraphQL Documentation', 'Official guide to GraphQL query language', 'docs', 'Backend', 'https://graphql.org/learn/'),
  ('React Native Documentation', 'Official guide for building mobile apps with React Native', 'docs', 'React', 'https://reactnative.dev/docs'),
  ('Flask Documentation', 'Official documentation for the Flask Python web framework', 'docs', 'Python', 'https://flask.palletsprojects.com/'),
  ('Effective Java', 'Joshua Bloch''s guide to Java best practices', 'book', 'Java', 'https://www.pearson.com/us/higher-education/program/Bloch-Effective-Java-3rd-Edition/PGM175081.html'),
  ('Angular Documentation', 'Official guide to the Angular framework', 'docs', 'Angular', 'https://angular.dev/'),
  ('Rust Programming Language Book', 'Official book for learning the Rust programming language', 'book', 'Rust', 'https://doc.rust-lang.org/book/'),
  ('D3.js Documentation', 'Official guide for D3.js data visualization library', 'docs', 'JavaScript', 'https://d3js.org/'),
  ('Django Documentation', 'Official guide for the Django Python web framework', 'docs', 'Python', 'https://docs.djangoproject.com/'),
  ('Linux Command Line Basics', 'Free course on Linux command line fundamentals', 'course', 'Linux', 'https://www.udemy.com/course/linux-command-line-basics/'),
  ('Redux Documentation', 'Official guide to state management with Redux', 'docs', 'React', 'https://redux.js.org/'),
  ('AWS Developer Guide', 'Amazon Web Services guide for developers', 'docs', 'Cloud', 'https://docs.aws.amazon.com/'),
  ('Go Programming Language', 'Official documentation for the Go language', 'docs', 'Go', 'https://go.dev/doc/'),
  ('Learn Vim', 'Interactive tutorial for learning Vim editor', 'course', 'Tools', 'https://www.openvim.com/'),
  ('Pragmatic Programmer', 'Guide to practical programming and software development', 'book', 'General', 'https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/'),
  ('Jest Documentation', 'Official guide for Jest JavaScript testing framework', 'docs', 'Testing', 'https://jestjs.io/docs/'),
  ('CS50: Introduction to Computer Science', 'Harvard''s free introductory computer science course', 'course', 'General', 'https://cs50.harvard.edu/x/2023/'),
  ('SQLAlchemy Documentation', 'Official guide for Python SQL toolkit and ORM', 'docs', 'Python', 'https://docs.sqlalchemy.org/'),
  ('C++ Reference', 'Comprehensive C++ language reference', 'docs', 'C++', 'https://en.cppreference.com/w/'),
  ('Ruby on Rails Guides', 'Official guides for Ruby on Rails framework', 'docs', 'Ruby', 'https://guides.rubyonrails.org/'),
  ('TensorFlow Documentation', 'Official guide for TensorFlow machine learning framework', 'docs', 'Machine Learning', 'https://www.tensorflow.org/learn'),
  ('Learn Git Branching', 'Interactive tutorial for mastering Git branching', 'course', 'Git', 'https://learngitbranching.js.org/'),
  ('Clean Architecture', 'Robert C. Martin''s guide to software architecture', 'book', 'General', 'https://www.pearson.com/us/higher-education/program/Martin-Clean-Architecture-A-Craftsman-s-Guide-to-Software-Structure-and-Design/PGM333789.html'),
  ('Chai Assertion Library', 'Official documentation for Chai testing assertions', 'docs', 'Testing', 'https://www.chaijs.com/'),
  ('FastAPI Documentation', 'Official guide for FastAPI Python web framework', 'docs', 'Python', 'https://fastapi.tiangolo.com/');