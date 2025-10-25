const chai = require("chai");
const chaiHttp = require("chai-http");
const server = require("../server");
const assert = chai.assert;

chai.use(chaiHttp);

suite("Functional Tests", () => {
  test("Translation with text and locale fields", (done) => {
    chai.request(server)
      .post("/api/translate")
      .send({ text: "Mangoes are my favorite fruit.", locale: "american-to-british" })
      .end((err, res) => {
        assert.equal(res.status, 200);
        assert.property(res.body, "text");
        assert.property(res.body, "translation");
        done();
      });
  });

  test("Invalid locale field", (done) => {
    chai.request(server)
      .post("/api/translate")
      .send({ text: "Hello", locale: "spanish-to-german" })
      .end((err, res) => {
        assert.deepEqual(res.body, { error: "Invalid value for locale field" });
        done();
      });
  });

  test("Missing text field", (done) => {
    chai.request(server)
      .post("/api/translate")
      .send({ locale: "american-to-british" })
      .end((err, res) => {
        assert.deepEqual(res.body, { error: "Required field(s) missing" });
        done();
      });
  });

  test("Missing locale field", (done) => {
    chai.request(server)
      .post("/api/translate")
      .send({ text: "Hello" })
      .end((err, res) => {
        assert.deepEqual(res.body, { error: "Required field(s) missing" });
        done();
      });
  });

  test("Empty text", (done) => {
    chai.request(server)
      .post("/api/translate")
      .send({ text: "", locale: "american-to-british" })
      .end((err, res) => {
        assert.deepEqual(res.body, { error: "No text to translate" });
        done();
      });
  });

  test("Text that needs no translation", (done) => {
    chai.request(server)
      .post("/api/translate")
      .send({ text: "Hello world", locale: "american-to-british" })
      .end((err, res) => {
        assert.equal(res.body.translation, "Everything looks good to me!");
        done();
      });
  });
});
