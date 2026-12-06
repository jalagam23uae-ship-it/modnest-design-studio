import {describe,it,expect} from 'vitest';
import {layoutsFor,estimate,rateAt,canCompare} from './domain';
describe('Capsule commercial rules',()=>{
 it('limits comparison to four models',()=>{expect(canCompare(['mini','studio','luxury','family'],'resort')).toBe(false);expect(canCompare(['mini','studio','luxury'],'resort')).toBe(true);});
 it('keeps missing prices quote-required',()=>{expect(estimate([100,null,20])).toBe(null);expect(estimate([100,0,20])).toBe(120);expect(rateAt({},'USD')).toBe(null);});
 it('limits small model layouts',()=>{expect(layoutsFor('20 ft')).toEqual(['Studio']);expect(layoutsFor('30 ft')).toEqual(['Studio','One bedroom']);expect(layoutsFor('40 ft')).toContain('Two bedrooms');});
});
