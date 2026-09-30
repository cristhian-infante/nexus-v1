import MicrosoftLoginController from './MicrosoftLoginController'
import ForcePasswordController from './ForcePasswordController'
const Auth = {
    MicrosoftLoginController: Object.assign(MicrosoftLoginController, MicrosoftLoginController),
ForcePasswordController: Object.assign(ForcePasswordController, ForcePasswordController),
}

export default Auth