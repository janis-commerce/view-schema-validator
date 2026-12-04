'use strict';

const assert = require('assert');
const sinon = require('sinon');
const fs = require('fs-extra');
const ymljs = require('yamljs');
const Validator = require('../lib/validator');

const browseSchemaJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/browse.json');
const browseSchemaExpectedJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/browse.json');
const browseWithCanCreateSchemaJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/browse-with-can-create.json');
const browseWithCanCreateSchemaExpectedJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/browse-with-can-create.json');
const browseSchemaCountDownJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/browse-countDown.json');
const browseSchemaCountDownExpectedJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/browse-countDown.json');
const browseSchemaColumnSortableMatchJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/browse-columnSortableMatch.json');
const browseSchemaColumnSortableMatchxpectedJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/browse-columnSortableMatch.json');
const browseWithRedirectSchemaJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/browse-with-redirect.json');
const browseWithRedirectSchemaExpectedJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/browse-with-redirect.json');
const browseWithMappersSchemaJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/browse-with-mappers.json');
const browseWithMappersExpectedJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/browse-with-mappers.json');
const editSchemaYml = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/edit.yml');
const editSchemaExpectedJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/edit.json');
const editWithActionsSchemaYml = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/edit-with-actions.yml');
const editWithActionsSchemaExpectedJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/edit-with-actions.json');
const editWithActionsStaticSchemaYml = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/edit-with-actions-static.yml');
const editWithActionsStaticSchemaExpectedJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/edit-with-actions-static.json');
const editWithActionsSourceSchemaYml = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/edit-with-actions-source.yml');
const editWithActionsSourceSchemaExpectedJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/edit-with-actions-source.json');
const editWithCanCreateSchemaYml = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/edit-with-canCreate-object.yml');
const editWithCanCreateExpectedJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/edit-with-canCreate-object.json');
const editWithMinMaxInputSchemaYml = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/edit-with-min-max-input.yml');
const editWithMinMaxInputSchemaExpectedJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/edit-with-min-max-input.json');
const editWithRemoteActionsSchemaYml = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/edit-with-remote-actions.yml');
const editWithRemoteActionsSchemaExpectedJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/edit-with-remote-actions.json');
const editWithRedirectYml = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/edit-with-redirect.yml');
const editWithRedirectExpectedJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/edit-with-redirect.json');
const editWithMultiValueWrapperYml = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/edit-with-multiValueWrapper.yml');
const editWithMultiValueWrapperExpectedJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/edit-with-multiValueWrapper.json');
const editWithLineBreakYml = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/edit-with-lineBreak.yml');
const editWithLineBreakExpectedJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/edit-with-lineBreak.json');
const newSchemaYml = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/new.yml');
const newWithMinMaxInputSchemaYml = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/new-with-min-max-input.yml');
const newSchemaExpectedJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/new.json');
const newWithRedirectSchemaYml = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/new-with-redirect.yml');
const newWithRedirectSchemaExpectedJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/new-with-redirect.json');
const dashboardSchemaYml = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/dashboard.yml');
const dashboardSchemaExpectedJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/dashboard.json');
const dashboardWithSourcesSchemaYml = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/dashboard-with-sources.yml');
const dashboardWithSourcesSchemaExpectedJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/dashboard-with-sources.json');
const dashboardWithLinksSchemaExpectedJson = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/dashboard-with-links.json');
const dashboardWithLinksSchemaYml = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/dashboard-with-links.yml');
const previewSchemaYml = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/preview.yml');
const previewSchemaExpected = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/preview.json');
const sectionExampleYML = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/section-example.yml');
const sectionExampleExpected = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/section-example.json');
const settingsYML = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/settings.yml');
const settingsExpected = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/settings.json');
const monitorSchemaYml = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/monitor.yml');
const monitorSchemaExpected = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/monitor.json');
const planningSchemaYml = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/planning.yml');
const planningSchemaExpected = fs.readFileSync(process.cwd() + '/tests/mocks/schemas/expected/planning.json');

describe('Test validation functions', () => {

	beforeEach(() => {
		sinon.restore();
	});

	it('Should error if pass schema with root not defined', () => {
		const schema = JSON.parse(browseSchemaJson.toString());
		delete schema.root;

		assert.throws(
			() => Validator.execute(schema, true, '/test/data.json'),
			{ message: 'root or rootComponent property not defined in /test/data.json' }
		);
	});

	it('Should error if has a error validation', () => {
		const schema = JSON.parse(browseSchemaJson.toString());
		delete schema.name;

		assert.throws(() => Validator.execute(schema, true, '/test/data.json'));
	});

	it('Should validate only', () => {
		const schema = JSON.parse(browseSchemaJson.toString());
		const validateSpy = sinon.spy(Validator, 'validate');
		const compileSpy = sinon.spy(Validator, 'compile');

		const data = Validator.execute(schema, false, '/test/data.json');

		assert(validateSpy.calledOnce);
		assert(compileSpy.notCalled);
		assert(data === undefined);
	});

	it('Should compile and validate', () => {
		const schema = JSON.parse(browseSchemaJson.toString());
		const validateSpy = sinon.spy(Validator, 'validate');
		const compileSpy = sinon.spy(Validator, 'compile');

		Validator.execute(schema, true, '/test/data.json');

		assert(validateSpy.calledOnce);
		assert(compileSpy.calledOnce);
	});

	it('Should compile if schema is valid', () => {
		const schema = JSON.parse(browseSchemaJson.toString());
		delete schema.name;

		const validateSpy = sinon.spy(Validator, 'validate');
		const compileSpy = sinon.spy(Validator, 'compile');

		assert.throws(() => Validator.execute(schema, true, '/test/data.json'));

		assert(validateSpy.calledOnce);
		assert(compileSpy.notCalled);
	});

	it('should schema builded is a expected', () => {

		const browseSchema = JSON.parse(browseSchemaJson.toString());
		const browseWithCanCreateSchema = JSON.parse(browseWithCanCreateSchemaJson.toString());
		const browseCountDownSchema = JSON.parse(browseSchemaCountDownJson.toString());
		const browseColumnSortableMatchSchema = JSON.parse(browseSchemaColumnSortableMatchJson.toString());
		const browseWithRedirectSchema = JSON.parse(browseWithRedirectSchemaJson.toString());
		const browseWithMappersSchema = JSON.parse(browseWithMappersSchemaJson.toString());
		const editSchema = ymljs.parse(editSchemaYml.toString());
		const editWithActionsSchema = ymljs.parse(editWithActionsSchemaYml.toString());
		const editWithActionsStaticSchema = ymljs.parse(editWithActionsStaticSchemaYml.toString());
		const editWithActionsSourceSchema = ymljs.parse(editWithActionsSourceSchemaYml.toString());
		const editWithCanCreateSchema = ymljs.parse(editWithCanCreateSchemaYml.toString());
		const editWithMinMaxInputSchema = ymljs.parse(editWithMinMaxInputSchemaYml.toString());
		const editWithRemoteActionsSchema = ymljs.parse(editWithRemoteActionsSchemaYml.toString());
		const editWithRedirectSchema = ymljs.parse(editWithRedirectYml.toString());
		const editWithMultiValueWrapperSchema = ymljs.parse(editWithMultiValueWrapperYml.toString());
		const editWithLineBreakSchema = ymljs.parse(editWithLineBreakYml.toString());
		const newSchema = ymljs.parse(newSchemaYml.toString());
		const newWithMinMaxInputSchema = ymljs.parse(newWithMinMaxInputSchemaYml.toString());
		const newWithRedirectSchema = ymljs.parse(newWithRedirectSchemaYml.toString());
		const dashboardSchema = ymljs.parse(dashboardSchemaYml.toString());
		const dashboardWithSourcesSchema = ymljs.parse(dashboardWithSourcesSchemaYml.toString());
		const dashboardWithLinksSchema = ymljs.parse(dashboardWithLinksSchemaYml.toString());
		const previewSchema = ymljs.parse(previewSchemaYml.toString());
		const sectionSchema = ymljs.parse(sectionExampleYML.toString());
		const settingsSchema = ymljs.parse(settingsYML.toString());
		const monitorSchema = ymljs.parse(monitorSchemaYml.toString());
		const planningSchema = ymljs.parse(planningSchemaYml.toString());

		const browseData = Validator.execute(browseSchema, true, '/test/data1.json');
		const browseWithCanCreateData = Validator.execute(browseWithCanCreateSchema, true, '/test/data1.json');
		const browseColumnSortableMatchData = Validator.execute(browseColumnSortableMatchSchema, true, '/test/data1.json');
		const editData = Validator.execute(editSchema, true, '/test/data2.json');
		const dashboardData = Validator.execute(dashboardSchema, true, '/test/data3.json');
		const previewData = Validator.execute(previewSchema, true, '/test/data4.json');
		const monitorData = Validator.execute(monitorSchema, true, '/test/data4.json');
		const sectionData = Validator.execute(sectionSchema, true, '/test/data5.json');
		const newData = Validator.execute(newSchema, true, '/test/data6.json');
		const editWithActionsData = Validator.execute(editWithActionsSchema, true, '/test/data7.json');
		const editWithActionsStaticData = Validator.execute(editWithActionsStaticSchema, true, '/test/data8.json');
		const editWithActionsSourceData = Validator.execute(editWithActionsSourceSchema, true, '/test/data9.json');
		const editWithRemoteActionsData = Validator.execute(editWithRemoteActionsSchema, true, '/test/data10.json');
		const editWithMinMaxInputData = Validator.execute(editWithMinMaxInputSchema, true, '/test/data11.json');
		const newWithMinMaxInputData = Validator.execute(newWithMinMaxInputSchema, true, '/test/data12.json');
		const editWithCanCreateData = Validator.execute(editWithCanCreateSchema, true, '/test/data13.json');
		const editWithRedirectData = Validator.execute(editWithRedirectSchema, true, '/test/data14.json');
		const editWithMultiValueWrapperData = Validator.execute(editWithMultiValueWrapperSchema, true, '/test/data22.json');
		const editWithLineBreakData = Validator.execute(editWithLineBreakSchema, true, '/test/data23.json');
		const browseWithRedirectMatchData = Validator.execute(browseWithRedirectSchema, true, '/test/data15.json');
		const newWithRedirectData = Validator.execute(newWithRedirectSchema, true, '/test/data16.json');
		const browseCountDownData = Validator.execute(browseCountDownSchema, true, '/test/data17.json');
		const planningData = Validator.execute(planningSchema, true, '/test/data17.json');
		const settingsData = Validator.execute(settingsSchema, true, '/test/data18.json');
		const dashboardWithSourcesData = Validator.execute(dashboardWithSourcesSchema, true, '/test/data19.json');
		const dashboardWithLinksData = Validator.execute(dashboardWithLinksSchema, true, '/test/data20.json');
		const browseWithMappersData = Validator.execute(browseWithMappersSchema, true, '/test/data21.json');

		sinon.assert.match(browseData, JSON.parse(browseSchemaExpectedJson.toString()));
		sinon.assert.match(browseWithCanCreateData, JSON.parse(browseWithCanCreateSchemaExpectedJson.toString()));
		sinon.assert.match(browseCountDownData, JSON.parse(browseSchemaCountDownExpectedJson.toString()));
		sinon.assert.match(browseColumnSortableMatchData, JSON.parse(browseSchemaColumnSortableMatchxpectedJson.toString()));
		sinon.assert.match(browseWithRedirectMatchData, JSON.parse(browseWithRedirectSchemaExpectedJson.toString()));
		sinon.assert.match(browseWithMappersData, JSON.parse(browseWithMappersExpectedJson.toString()));
		sinon.assert.match(editData, JSON.parse(editSchemaExpectedJson.toString()));
		sinon.assert.match(editWithActionsData, JSON.parse(editWithActionsSchemaExpectedJson.toString()));
		sinon.assert.match(editWithActionsStaticData, JSON.parse(editWithActionsStaticSchemaExpectedJson.toString()));
		sinon.assert.match(editWithActionsSourceData, JSON.parse(editWithActionsSourceSchemaExpectedJson.toString()));
		sinon.assert.match(editWithCanCreateData, JSON.parse(editWithCanCreateExpectedJson.toString()));
		sinon.assert.match(editWithMinMaxInputData, JSON.parse(editWithMinMaxInputSchemaExpectedJson.toString()));
		sinon.assert.match(editWithRemoteActionsData, JSON.parse(editWithRemoteActionsSchemaExpectedJson.toString()));
		sinon.assert.match(editWithRedirectData, JSON.parse(editWithRedirectExpectedJson.toString()));
		sinon.assert.match(editWithMultiValueWrapperData, JSON.parse(editWithMultiValueWrapperExpectedJson.toString()));
		sinon.assert.match(editWithLineBreakData, JSON.parse(editWithLineBreakExpectedJson.toString()));
		sinon.assert.match(newData, JSON.parse(newSchemaExpectedJson.toString()));
		sinon.assert.match(newWithMinMaxInputData, JSON.parse(newSchemaExpectedJson.toString()));
		sinon.assert.match(newWithRedirectData, JSON.parse(newWithRedirectSchemaExpectedJson.toString()));
		sinon.assert.match(dashboardData, JSON.parse(dashboardSchemaExpectedJson.toString()));
		sinon.assert.match(dashboardWithSourcesData, JSON.parse(dashboardWithSourcesSchemaExpectedJson.toString()));
		sinon.assert.match(dashboardWithLinksData, JSON.parse(dashboardWithLinksSchemaExpectedJson.toString()));
		sinon.assert.match(previewData, JSON.parse(previewSchemaExpected.toString()));
		sinon.assert.match(sectionData, JSON.parse(sectionExampleExpected.toString()));
		sinon.assert.match(settingsData, JSON.parse(settingsExpected.toString()));
		sinon.assert.match(monitorData, JSON.parse(monitorSchemaExpected.toString()));
		sinon.assert.match(planningData, JSON.parse(planningSchemaExpected.toString()));
	});

	it('should error with default schema', () => {
		const schemaOne = { url: 'http://janis.in' };
		const schemaTwo = { root: 5, url: 'http://janis.in' };

		assert.throws(() => Validator.execute(schemaOne, true, '/test/data.json'));
		assert.throws(() => Validator.execute(schemaTwo, true, '/test/data.json'));
	});

	it('should pass validation and build data with default schema', () => {
		const validateSpy = sinon.spy(Validator, 'validate');
		const compileSpy = sinon.spy(Validator, 'compile');

		const schema = { root: 'Terminal', url: 'http://janis.in' };

		Validator.execute(schema, true, '/test/data.json');

		assert(validateSpy.calledOnce);
		assert(compileSpy.calledOnce);
	});

	context('CheckList component new properties', () => {

		const findFieldByName = (node, name) => {
			if(!node || typeof node !== 'object')
				return null;

			if(node.name === name && node.component === 'CheckList')
				return node;

			for(const value of Object.values(node)) {
				const found = findFieldByName(value, name);
				if(found)
					return found;
			}

			return null;
		};

		const buildEditSchemaWithCheckListAttributes = attributes => {
			const schema = ymljs.parse(editSchemaYml.toString());
			const checkList = findFieldByName(schema, 'checklistOne');
			checkList.componentAttributes = { ...checkList.componentAttributes, ...attributes };
			return schema;
		};

		it('should accept firstSections as an array of strings and prioritizeCheckedSections as a boolean', () => {
			const schema = buildEditSchemaWithCheckListAttributes({
				firstSections: ['refund', 'exchange'],
				prioritizeCheckedSections: true
			});

			const data = Validator.execute(schema, true, '/test/data.json');
			const checkList = findFieldByName(data, 'checklistOne');

			assert.deepStrictEqual(checkList.componentAttributes.firstSections, ['refund', 'exchange']);
			assert.strictEqual(checkList.componentAttributes.prioritizeCheckedSections, true);
		});

		it('should error if firstSections is not an array', () => {
			const schema = buildEditSchemaWithCheckListAttributes({ firstSections: 'refund' });

			assert.throws(() => Validator.execute(schema, true, '/test/data.json'));
		});

		it('should error if firstSections items are not strings', () => {
			const schema = buildEditSchemaWithCheckListAttributes({ firstSections: [1, 2] });

			assert.throws(() => Validator.execute(schema, true, '/test/data.json'));
		});

		it('should error if prioritizeCheckedSections is not a boolean', () => {
			const schema = buildEditSchemaWithCheckListAttributes({ prioritizeCheckedSections: 'yes' });

			assert.throws(() => Validator.execute(schema, true, '/test/data.json'));
		});

	});

	context('Image component attributes', () => {

		const buildBrowseSchemaWithImageAttributes = attributes => {
			const schema = JSON.parse(browseSchemaJson.toString());
			const image = schema.fields.find(({ name }) => name === 'exampleImageWithProps');
			image.componentAttributes = { ...image.componentAttributes, ...attributes };
			return schema;
		};

		const isReferenceImageTypeError = ({ errors }) => errors.some(({ keyword, dataPath }) => (
			keyword === 'type' && dataPath.endsWith('.componentAttributes.referenceImage')
		));

		it('should accept expandable as a boolean', () => {
			const schema = buildBrowseSchemaWithImageAttributes({ expandable: true });

			const data = Validator.execute(schema, true, '/test/data.json');
			const image = data.fields.find(({ name }) => name === 'exampleImageWithProps');

			assert.strictEqual(image.componentAttributes.expandable, true);
		});

		it('should error if expandable is not a boolean', () => {
			const schema = buildBrowseSchemaWithImageAttributes({ expandable: 'yes' });

			assert.throws(() => Validator.execute(schema, true, '/test/data.json'));
		});

		it('should accept referenceImage as a boolean', () => {
			[true, false].forEach(referenceImage => {
				const data = Validator.execute(buildBrowseSchemaWithImageAttributes({ referenceImage }), true, '/test/data.json');
				const image = data.fields.find(({ name }) => name === 'exampleImageWithProps');

				assert.strictEqual(image.componentAttributes.referenceImage, referenceImage);
			});
		});

		it('should not add referenceImage when it is not defined', () => {
			const data = Validator.execute(buildBrowseSchemaWithImageAttributes({}), true, '/test/data.json');
			const image = data.fields.find(({ name }) => name === 'exampleImageWithProps');

			assert.ok(!('referenceImage' in image.componentAttributes));
		});

		it('should error on referenceImage if it is not a boolean', () => {
			['true', 1].forEach(referenceImage => {
				const schema = buildBrowseSchemaWithImageAttributes({ referenceImage });

				assert.throws(() => Validator.execute(schema, true, '/test/data.json'), isReferenceImageTypeError);
			});
		});

		context('in Edit body', () => {

			const findImage = node => {
				if(!node || typeof node !== 'object')
					return null;

				if(node.name === 'exampleImageWithProps' && node.component === 'Image')
					return node;

				for(const value of Object.values(node)) {
					const found = findImage(value);
					if(found)
						return found;
				}

				return null;
			};

			const buildEditSchemaWithImageAttributes = attributes => {
				const schema = ymljs.parse(editSchemaYml.toString());
				const image = findImage(schema);
				image.componentAttributes = { ...image.componentAttributes, ...attributes };
				return schema;
			};

			it('should accept expandable as a boolean', () => {
				const schema = buildEditSchemaWithImageAttributes({ expandable: true });

				const data = Validator.execute(schema, true, '/test/data.json');

				assert.strictEqual(findImage(data).componentAttributes.expandable, true);
			});

			it('should error if expandable is not a boolean', () => {
				const schema = buildEditSchemaWithImageAttributes({ expandable: 'yes' });

				assert.throws(() => Validator.execute(schema, true, '/test/data.json'));
			});

			it('should accept referenceImage as a boolean', () => {
				[true, false].forEach(referenceImage => {
					const data = Validator.execute(buildEditSchemaWithImageAttributes({ referenceImage }), true, '/test/data.json');

					assert.strictEqual(findImage(data).componentAttributes.referenceImage, referenceImage);
				});
			});

			it('should error on referenceImage if it is not a boolean', () => {
				['true', 1].forEach(referenceImage => {
					const schema = buildEditSchemaWithImageAttributes({ referenceImage });

					assert.throws(() => Validator.execute(schema, true, '/test/data.json'), isReferenceImageTypeError);
				});
			});

		});

	});

	context('Browse callout property', () => {

		const buildBrowseSchemaWithCallout = callout => ({ ...JSON.parse(browseSchemaJson.toString()), callout });

		const assertCalloutError = (callout, keyword, dataPath) => {
			assert.throws(() => Validator.execute(buildBrowseSchemaWithCallout(callout), true, '/test/data.json'), ({ errors }) => {
				assert.deepStrictEqual(errors.map(error => [error.keyword, error.dataPath]), [[keyword, dataPath]]);
				return true;
			});
		};

		it('should accept a callout with only value and fill componentAttributes defaults', () => {
			const data = Validator.execute(buildBrowseSchemaWithCallout({ value: 'some.notice' }), true, '/test/data.json');

			assert.deepStrictEqual(data.callout, {
				value: 'some.notice',
				componentAttributes: { type: 'info', closable: false }
			});
		});

		it('should fill the missing componentAttributes defaults', () => {
			const callout = { value: 'some.notice', componentAttributes: { closable: true } };

			const data = Validator.execute(buildBrowseSchemaWithCallout(callout), true, '/test/data.json');

			assert.deepStrictEqual(data.callout.componentAttributes, { type: 'info', closable: true });
		});

		it('should accept a callout with value, mapper and componentAttributes', () => {
			const callout = {
				value: 'dataLake.pickerProductivity.weighableItemsNotice',
				mapper: { name: 'translate' },
				componentAttributes: { type: 'info', closable: true }
			};

			const data = Validator.execute(buildBrowseSchemaWithCallout(callout), true, '/test/data.json');

			assert.deepStrictEqual(data.callout, callout);
		});

		it('should error if callout has no value', () => {
			assertCalloutError({ mapper: 'translate' }, 'required', '.callout');
		});

		it('should error if componentAttributes type is not allowed', () => {
			const callout = { value: 'some.notice', componentAttributes: { type: 'success' } };

			assertCalloutError(callout, 'enum', '.callout.componentAttributes.type');
		});

		it('should error if componentAttributes closable is not a boolean', () => {
			const callout = { value: 'some.notice', componentAttributes: { closable: 'yes' } };

			assertCalloutError(callout, 'type', '.callout.componentAttributes.closable');
		});

		it('should error if callout has an unknown property', () => {
			const callout = { value: 'some.notice', title: 'some.title' };

			assertCalloutError(callout, 'additionalProperties', '.callout');
		});

		it('should error if componentAttributes has an unknown property', () => {
			const callout = { value: 'some.notice', componentAttributes: { type: 'info', icon: 'info' } };

			assertCalloutError(callout, 'additionalProperties', '.callout.componentAttributes');
		});

	});

});
