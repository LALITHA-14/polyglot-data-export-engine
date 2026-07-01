const jobs = {};

exports.create = (job) => {
  const id = require("crypto").randomUUID();
  jobs[id] = job;
  return id;
};

exports.get = (id) => jobs[id];