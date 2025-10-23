import React, { Suspense, lazy } from 'react';


// Lazy-load remote components
const Tasks = lazy(() => import('tasks/Tasks'));
const Focus = lazy(() => import('focusApp/Focus'));
const Schedule = lazy(() => import('schedule/Schedule'));
const Notes = React.lazy(() => import('notes/Notes'));
console.log(Notes)

// Minimal functional wrapper for display
const LazyWrapper = ({ Component, name }) => (
  <div style={{ border: '1px solid gray', padding: '10px', margin: '10px 0' }}>
    <h3>{name}</h3>
    <Suspense fallback={<div>Loading {name}...</div>}>
      <Component />
    </Suspense>
  </div>
);

const App = () => {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Shell Application</h1>
      <LazyWrapper Component={Tasks} name="Tasks" />
      <LazyWrapper Component={Focus} name="Focus" />
      <LazyWrapper Component={Notes} name="Notes" />
      <LazyWrapper Component={Schedule} name="Schedule" />
    </div>
  );
};

export default App;
