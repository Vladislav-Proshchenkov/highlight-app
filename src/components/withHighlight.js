import React from 'react';
import New from './New';
import Popular from './Popular';

export default function withHighlight(Component) {
  return function WrappedComponent(props) {
    if (props.views >= 1000) {
      return (
        <Popular>
          <Component {...props} />
        </Popular>
      );
    } else if (props.views < 100) {
      return (
        <New>
          <Component {...props} />
        </New>
      );
    }
    return <Component {...props} />;
  };
}