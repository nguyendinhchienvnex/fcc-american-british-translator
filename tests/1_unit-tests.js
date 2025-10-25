const chai = require("chai");
const assert = chai.assert;
const Translator = require("../components/translator.js");
const translator = new Translator();

suite("Unit Tests", () => {
  // American -> British
  test("Mangoes are my favorite fruit.", () => {
    const res = translator.translate("Mangoes are my favorite fruit.", "american-to-british");
    assert.include(res.translation, "favourite");
  });

  test("I ate yogurt for breakfast.", () => {
    const res = translator.translate("I ate yogurt for breakfast.", "american-to-british");
    assert.include(res.translation, "yoghurt");
  });

  test("We had a party at my friend's condo.", () => {
    const res = translator.translate("We had a party at my friend's condo.", "american-to-british");
    assert.include(res.translation, "flat");
  });

  test("Can you toss this in the trashcan for me?", () => {
    const res = translator.translate("Can you toss this in the trashcan for me?", "american-to-british");
    assert.include(res.translation, "bin");
  });

  test("The parking lot was full.", () => {
    const res = translator.translate("The parking lot was full.", "american-to-british");
    assert.include(res.translation, "car park");
  });

  test("Like a high tech Rube Goldberg machine.", () => {
    const res = translator.translate("Like a high tech Rube Goldberg machine.", "american-to-british");
    assert.include(res.translation, "Heath Robinson");
  });

  test("To play hooky means to skip class or work.", () => {
    const res = translator.translate("To play hooky means to skip class or work.", "american-to-british");
    assert.include(res.translation, "bunk off");
  });

  test("No Mr. Bond, I expect you to die.", () => {
    const res = translator.translate("No Mr. Bond, I expect you to die.", "american-to-british");
    assert.include(res.translation, "Mr");
  });

  test("Dr. Grosh will see you now.", () => {
    const res = translator.translate("Dr. Grosh will see you now.", "american-to-british");
    assert.include(res.translation, "Dr");
  });

  test("Lunch is at 12:15 today.", () => {
    const res = translator.translate("Lunch is at 12:15 today.", "american-to-british");
    assert.include(res.translation, "12.15");
  });

  // British -> American
  test("We watched the footie match for a while.", () => {
    const res = translator.translate("We watched the footie match for a while.", "british-to-american");
    assert.include(res.translation, "soccer");
  });

  test("Paracetamol takes up to an hour to work.", () => {
    const res = translator.translate("Paracetamol takes up to an hour to work.", "british-to-american");
    assert.include(res.translation, "Tylenol");
  });

  test("First, caramelise the onions.", () => {
    const res = translator.translate("First, caramelise the onions.", "british-to-american");
    assert.include(res.translation, "caramelize");
  });

  test("I spent the bank holiday at the funfair.", () => {
    const res = translator.translate("I spent the bank holiday at the funfair.", "british-to-american");
    assert.include(res.translation, "public holiday");
  });

  test("I had a bicky then went to the chippy.", () => {
    const res = translator.translate("I had a bicky then went to the chippy.", "british-to-american");
    assert.include(res.translation, "cookie");
  });

  test("I've just got bits and bobs in my bum bag.", () => {
    const res = translator.translate("I've just got bits and bobs in my bum bag.", "british-to-american");
    assert.include(res.translation, "odds and ends");
  });

  test("The car boot sale at Boxted Airfield was called off.", () => {
    const res = translator.translate("The car boot sale at Boxted Airfield was called off.", "british-to-american");
    assert.include(res.translation, "swap meet");
  });

  test("Have you met Mrs Kalyani?", () => {
    const res = translator.translate("Have you met Mrs Kalyani?", "british-to-american");
    assert.include(res.translation, "Mrs.");
  });

  test("Prof Joyner of King's College, London.", () => {
    const res = translator.translate("Prof Joyner of King's College, London.", "british-to-american");
    assert.include(res.translation, "Prof.");
  });

  test("Tea time is usually around 4 or 4.30.", () => {
    const res = translator.translate("Tea time is usually around 4 or 4.30.", "british-to-american");
    assert.include(res.translation, "4:30");
  });
});
