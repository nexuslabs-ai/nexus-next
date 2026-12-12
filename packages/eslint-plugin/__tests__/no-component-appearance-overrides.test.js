import { RuleTester } from 'eslint';
import tseslint from 'typescript-eslint';
import { describe, it } from 'vitest';

import plugin from '../src/index.js';

RuleTester.describe = describe;
RuleTester.it = it;
const tester = new RuleTester({
  languageOptions: {
    parser: tseslint.parser,
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
});
const imports =
  "import { Button, Input, CardContent, DialogTitle } from '@nxds/react';";
tester.run(
  'no-component-appearance-overrides',
  plugin.rules['no-component-appearance-overrides'],
  {
    valid: [
      `${imports} <Button className="nx:mt-4 nx:w-full nx:md:w-auto" />;`,
      `${imports} <CardContent className="nx:flex nx:flex-col nx:gap-6" />;`,
      `${imports} <Input className={wide ? 'nx:w-full' : 'nx:max-w-sm'} />;`,
      `${imports} <Button className={wide && 'nx:[width:220px]'} />;`,
      `${imports} <DialogTitle asChild><h2>Settings</h2></DialogTitle>;`,
      `import { Button } from './unrelated'; <Button className="rounded-full" />;`,
      `${imports} <div className="nx:bg-primary-background" />;`,
      `${imports} function Example(Button) { return <Button className="custom" />; }`,
    ],
    invalid: [
      ...[
        'nx:bg-red-500',
        'nx:rounded-lg',
        'nx:p-4',
        'nx:h-10',
        'nx:text-sm',
        'nx:shadow-lg',
        'nx:opacity-50',
        'nx:[--nx-color-foreground:red]',
        'nx:[&_input]:w-full',
        'nx:before:w-full',
        'custom-button',
        'nx:w-full!',
      ].map((value) => ({
        code: `${imports} <Button className="${value}" />;`,
        errors: [{ messageId: 'appearance' }],
      })),
      {
        code: "import { Button as Action } from '@/components/button/button'; <Action className='nx:bg-red-500' />;",
        errors: [{ messageId: 'appearance' }],
      },
      {
        code: "import { Input } from '../components/input/input.tsx'; <Input className='nx:text-sm' />;",
        errors: [{ messageId: 'appearance' }],
      },
      {
        code: "import * as UI from '@nxds/react'; <UI.Input className='nx:text-sm' />;",
        errors: [{ messageId: 'appearance' }],
      },
      {
        code: `${imports} <Input className={classes} />;`,
        errors: [{ messageId: 'dynamic' }],
      },
      {
        code: `${imports} <Button className={cn('nx:w-full', classes)} />;`,
        errors: [{ messageId: 'dynamic' }],
      },
      {
        code: `${imports} <Input style={{ color: 'red' }} />;`,
        errors: [{ messageId: 'style' }],
      },
      {
        code: `${imports} <Button {...props} />;`,
        errors: [{ messageId: 'spread' }],
      },
      {
        code: `${imports} <Button asChild><a className="nx:rounded-full" /></Button>;`,
        errors: [{ messageId: 'appearance' }],
      },
      {
        code: `${imports} <Input className={wide ? 'nx:w-full' : 'nx:bg-red-500'} />;`,
        errors: [{ messageId: 'appearance' }],
      },
    ],
  }
);
