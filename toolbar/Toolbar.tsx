import AlertButton from './AlertButton';

const buttons = [
  { message: 'Downloading!',        children: 'Download File'     },
  { message: 'Sharing!',            children: 'Share Document'    },
  { message: 'Printing!',           children: 'Print Page'        },
  { message: 'Saving to cloud!',    children: 'Save to Cloud'     },
  { message: '',                    children: 'Empty Message'     }, // edge case
  { message: '   ',                 children: 'Whitespace Only'   }, // edge case
  { message: 'Special chars: !@#$', children: 'Special Chars'     }, // edge case
];

export default function Toolbar() {
  return (
    <div className="flex flex-wrap gap-2 p-4">
      {buttons.map((btn, index) => (
        <AlertButton key={index} message={btn.message}>
          {btn.children}
        </AlertButton>
      ))}
    </div>
  );
}