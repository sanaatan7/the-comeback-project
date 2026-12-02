import { app } from "./src/app";
import { config } from "./src/config/config";

const PORT = config.PORT ;

app.listen(PORT, () => {
  console.log(`Srver is running at port ${PORT}`);
});
