import { defineStack } from '@objectstack/spec';
import * as objects from './src/objects';

export default defineStack({
  manifest: {
    id: 'com.techflow.mitr',
    namespace: 'mitr',
    version: '0.1.0',
    type: 'app',
    name: 'Mitr',
    description: 'Mitr application built with ObjectStack',
  },

  objects: Object.values(objects),
});
