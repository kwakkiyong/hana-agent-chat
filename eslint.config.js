/**
 * @description       코드 품질 역할을 설정하는 파일
 *
 * @Author            KwonDooHyeon
 * @Date              2025-01-14
 *
 * @LastModifiedBy    KwonDooHyeon
 * @LastModifiedDate  2025-02-14
 *
 * -------- 주요변경사항 --------
 */
import eslint from '@eslint/js';
import eslintConfigPrettier from 'eslint-config-prettier';
import boundaries from 'eslint-plugin-boundaries';
import reactPlugin from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import unicornPlugin from 'eslint-plugin-unicorn';
import globals from 'globals';
import tseslint from 'typescript-eslint';

/**
 * EsLint 참고 문서
 *
 * @see https://github.com/import-js/eslint-plugin-import
 * @see https://github.com/jsx-eslint/eslint-plugin-react
 * @see https://typescript-eslint.io/
 * @see https://eslint.org/docs/latest/rules/
 * @see https://www.npmjs.com/package/eslint-plugin-unicorn
 *
 * FSD Import 참고 문서
 *
 * @see https://www.npmjs.com/package/eslint-plugin-boundaries
 * @see https://www.npmjs.com/package/eslint-import-resolver-alias
 *
 * EsLint와 Prettierrc간 충돌 참고 문서
 *
 * @see https://github.com/prettier/eslint-config-prettier
 * @see https://typescript-eslint.io/users/what-about-formatting/
 */

export default tseslint.config(
  {
    ignores: ['dist'],
  },
  {
    extends: [
      eslint.configs.recommended, // ESLint 기본 규칙
      ...tseslint.configs.recommended, // TypeScript 관련 ESLint 규칙
      eslintConfigPrettier, // Prettier 규칙과 충돌할 수 있는 ESLint 규칙 비활성화
    ],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2024,
      globals: globals.browser,
      parser: tseslint.parser,
      parserOptions: {
        project: ['./tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: {
      react: reactPlugin,
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      boundaries, // FSD Import EsLint
      unicorn: unicornPlugin,
    },
    settings: {
      // FSD Import EsLint
      'boundaries/elements': [
        { type: '@app', pattern: 'src/app/**' },
        { type: '@pages', pattern: 'src/pages/**' },
        { type: '@components', pattern: 'src/components/**' },
        { type: '@features', pattern: 'src/features/**' },
        { type: '@entities', pattern: 'src/entities/**' },
        { type: '@shared', pattern: 'src/shared/**' },
      ],

      // React 버전 명시
      react: {
        version: '19.0',
      },
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      ...boundaries.configs.recommended.rules,
      // unicorn 약어 사용 금지 - 특정 키워드 허용
      'unicorn/prevent-abbreviations': [
        'warn',
        {
          allowList: {
            ref: true,
            Ref: true,
            props: true,
            Props: true,
            max: true,
            min: true,
            prev: true,
            utils: true,
            Utils: true,
            param: true,
            Param: true,
            params: true,
          },
        },
      ],

      // FSD Import EsLint
      'boundaries/element-types': [
        'error',
        {
          default: 'disallow',
          rules: [
            {
              from: '@app',
              allow: ['@app', '@pages', '@components', '@features', '@entities', '@shared'], // app은 모든 레벨 import 가능
            },
            {
              from: '@pages',
              allow: ['@pages', '@components', '@features', '@entities', '@shared'], // pages는 아래 레벨만 import 가능
            },
            {
              from: '@components',
              allow: ['@components', '@features', '@entities', '@shared'], // components 아래 레벨만 import 가능
            },
            {
              from: '@features',
              allow: ['@features', '@entities', '@shared'], // features는 features, entities, shared를 import 가능
            },
            {
              from: '@entities',
              allow: ['@entities', '@shared'], // entities는 entities와 shared를 import 가능
            },
            {
              from: '@shared',
              allow: ['@shared'], // shared는 오직 shared만 import 가능
            },
          ],
        },
      ],

      // 상대 경로 및 React 사용시 경고 표시
      'no-restricted-imports': [
        'warn',
        {
          patterns: ['.*'],
          paths: [
            {
              name: 'react',
              importNames: ['default'],
              message: '리액트 17 이상에서는 React를 import를 할 필요 없으니 제거해주세요.',
            },
          ],
        },
      ],

      // 선언 전에 변수를 사용하지 않도록 경고
      '@typescript-eslint/no-use-before-define': 'warn',

      // 변수
      '@typescript-eslint/no-unused-vars': 'warn', // 미사용 변수 및 import

      // 함수
      'prefer-arrow-callback': ['error', { allowNamedFunctions: false }], // 콜백 함수는 Arrow 함수 로만 허용
      'func-style': ['error', 'expression'], // 함수 선언 대신 함수 표현식(Arrow 함수)만 허용

      // 컴포넌트
      'react/function-component-definition': [
        'warn',
        {
          namedComponents: 'arrow-function', // 이름 있는 컴포넌트 - Arrow 함수로만 작성
        },
      ],

      // Fragment
      'react/jsx-no-useless-fragment': ['warn', { allowExpressions: true }], // 불필요 Fragment 경고 표시

      // JSX 속성 정렬
      'react/jsx-sort-props': [
        'warn',
        {
          reservedFirst: true, // 예약어 속성(key, ref)은 맨 앞으로 배치
          callbacksLast: true, // 콜백(props)은 맨 뒤로 정렬
          noSortAlphabetically: true, // 알파벳 순서 강제하지 않음
        },
      ],

      // 1) React 관련 추가 규칙
      // boolean props 사용 시 isOpen={true} 처럼 명시적으로 사용하도록 강제
      'react/jsx-boolean-value': ['warn', 'always'],

      // 불필요한 중괄호 표현(예: className={"some-class"})을 막아 코드 가독성을 유지
      'react/jsx-curly-brace-presence': ['warn', { props: 'never', children: 'never' }],

      // Export 되는 함수, 메서드, 클래스 등의 매개변수와 반환 타입을 명시적으로 선언하도록 강제 - productiuon 배포시 'error'로 변경)
      '@typescript-eslint/explicit-module-boundary-types': [
        'warn',
        {
          allowArgumentsExplicitlyTypedAsAny: false, // Any 타입 사용 불가 - 파라메터 타입에 구체적인 타입 또는 unknown 타입 사용 권장
          allowDirectConstAssertionInArrowFunctions: false, // Allow function 에서 as const를 사용한 경우에도 명시적 타입 선언을 강제
          allowedNames: ['render', 'init'], // render, init 함수는 명시적 타입 선언 생략 가능 - 필요한 경우에 함수 이름 추가
          allowHigherOrderFunctions: false, // High Order Function(고차 함수)의 경우에도 명시적 리턴 타입 선언 강제
          allowTypedFunctionExpressions: false, // 함수 표현식에 대하여 :string 같은 명시적 타입 선언을 강제
        },
      ],

      // 2) TypeScript ESLint 추가 규칙
      // any 타입 사용 시 경고 (사용을 중단하도록 요청 - productiuon 배포시 'error'로 변경)
      '@typescript-eslint/no-explicit-any': 'warn',

      // 3) Cyclomatic Complexity
      // 코드 복잡도를 계산하여 복잡도가 15 이상 높은 코드에 대해 경고
      complexity: ['warn', 15],

      // 4) if, for 등 중첩 깊이가 5 이상인 경우 경고
      'max-depth': ['warn', 5],

      // 5) tsx, ts 파일 최대 라인 수가 600줄을 넘어가면 경고
      'max-lines': ['warn', 600],

      // 6) Function 파라미터 수가 5개를 넘어가면 경고
      'max-params': ['warn', 5],

      // 7) console.log(), alert 사용시 경고 - productiuon 배포시 'error'로 변경
      'no-console': ['warn', { allow: ['warn', 'error', 'debug'] }],
      'no-alert': 'warn',

      // 8) 블록에 괄호를 하지 않을 경우 경고
      curly: ['warn', 'all'],

      // 9) 파일 네이밍 규칙 - 일반 파일은 camelCase
      'unicorn/filename-case': [
        'error',
        {
          case: 'camelCase',
          ignore: ['.+\\.tsx$', '.+\\.jsx$'],
        },
      ],

      // 10) 조건문 작성 규칙 - 부정 연산자 사용 제한
      'no-negated-condition': 'warn',

      // 11) 원시 타입으로 타입 추정 가능시 제네릭 타입 명시 금지
      '@typescript-eslint/no-unnecessary-type-arguments': 'warn',

      // 12) 불필요한 타입 조건 방지
      '@typescript-eslint/no-unnecessary-type-constraint': 'warn',

      // 13) React useState에서 원시 타입에 불필요한 제네릭 타입 명시 금지
      'no-restricted-syntax': [
        'warn',
        {
          selector:
            'CallExpression[callee.name="useState"][arguments.length=1] > TSTypeParameterInstantiation[params.length=1][params.0.type="TSNumberKeyword"]',
          message: 'useState에 number 타입의 제네릭 타입 명시는 초기값으로 타입 추론이 가능하므로 불필요합니다.',
        },
        {
          selector:
            'CallExpression[callee.name="useState"][arguments.length=1] > TSTypeParameterInstantiation[params.length=1][params.0.type="TSStringKeyword"]',
          message: 'useState에 string 타입의 제네릭 타입 명시는 초기값으로 타입 추론이 가능하므로 불필요합니다.',
        },
        {
          selector:
            'CallExpression[callee.name="useState"][arguments.length=1] > TSTypeParameterInstantiation[params.length=1][params.0.type="TSBooleanKeyword"]',
          message: 'useState에 boolean 타입의 제네릭 타입 명시는 초기값으로 타입 추론이 가능하므로 불필요합니다.',
        },
      ],
    },
  },

  // 컴포넌트 파일(.tsx, .jsx)에 대한 별도 규칙 적용
  {
    files: ['**/*.tsx', '**/*.jsx'],
    rules: {
      // 컴포넌트 파일은 PascalCase 사용 (index.tsx, index.jsx 제외)
      'unicorn/filename-case': [
        'warn',
        {
          case: 'pascalCase',
          ignore: ['index.tsx', 'index.jsx'],
        },
      ],
    },
  },
  // 파일 이름 규칙 예외 적용
  {
    files: ['src/main.tsx', 'src/vite-env.d.ts'],
    rules: {
      'unicorn/filename-case': 'off',
      'unicorn/prevent-abbreviations': 'off',
    },
  },
);

