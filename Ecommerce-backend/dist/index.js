"use strict";
var __awaiter =
  (this && this.__awaiter) ||
  function (thisArg, _arguments, P, generator) {
    function adopt(value) {
      return value instanceof P
        ? value
        : new P(function (resolve) {
            resolve(value);
          });
    }
    return new (P || (P = Promise))(function (resolve, reject) {
      function fulfilled(value) {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      }
      function rejected(value) {
        try {
          step(generator["throw"](value));
        } catch (e) {
          reject(e);
        }
      }
      function step(result) {
        result.done
          ? resolve(result.value)
          : adopt(result.value).then(fulfilled, rejected);
      }
      step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
  };
var __importDefault =
  (this && this.__importDefault) ||
  function (mod) {
    return mod && mod.__esModule ? mod : { default: mod };
  };
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const User_1 = __importDefault(require("./models/User"));
const dotenv_1 = __importDefault(require("dotenv"));
const dbConfig_1 = __importDefault(require("dbConfig/dbConfig"));
const path_1 = __importDefault(require("path"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
dotenv_1.default.config({
  path: path_1.default.resolve(
    __dirname,
    `../env/env.${process.env.ENVIRONMENT}`
  ),
});
const port = process.env.PORT || 4000;
(0, dbConfig_1.default)();
app.get("/getRoute", (req, res) =>
  __awaiter(void 0, void 0, void 0, function* () {
    try {
      const getUsers = yield User_1.default.find();
      if (!getUsers) {
        return res.status(404).json({
          status: "Fail",
          statusCode: 404,
          message: "No Data Exist ",
        });
      }
      return res.status(200).json({
        status: "Success",
        statusCode: 200,
        message: "Data Created Successfully",
        data: getUsers,
      });
    } catch (e) {
      return res.status(500).json({
        status: "Error",
        statusCode: 500,
        message: "Internal Server Error",
      });
    }
  })
);
app.post("/createUser", (req, res) =>
  __awaiter(void 0, void 0, void 0, function* () {
    try {
      const { UserName, Age, PhoneNo, Nationality } = req.body;
      console.log("data creating..");
      const postData = yield User_1.default.create({
        UserName,
        Age,
        PhoneNo,
        Nationality,
      });
      if (!postData) {
        return res.status(404).json({
          status: "404 Fail",
          statusCode: 404,
          message: "Data not avalaible",
        });
      }
      return res.status(200).json({
        status: "Success OK",
        statusCode: 200,
        message: "Data get Successfully",
        data: postData,
      });
    } catch (e) {
      return res.status(500).json({
        status: "Error",
        statusCode: 500,
        message: "Internal Server Error",
      });
    }
  })
);
app.put("/datachange", (req, res) =>
  __awaiter(void 0, void 0, void 0, function* () {
    try {
      const { UserName, Age, PhoneNo, Nationality } = req.body;
      const findData = yield User_1.default.findById(
        "678f96bb6b5124b3960e728b"
      );
      if (findData) {
      }
    } catch (e) {}
  })
);
app.listen(port, () => {
  console.log(`Server is Listening on port:${port}`);
});
