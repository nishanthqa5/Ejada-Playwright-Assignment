
export const loginData = [

    {
        testName: 'TC01 - Valid standard user',
        username: 'standard_user',
        password: 'secret_sauce',
        expectedResult: 'success'
    },

    {
        testName: 'TC02 - Invalid username',
        username: 'invalid_user',
        password: 'secret_sauce',
        expectedResult: 'failure',
        errorMessage: 'Username and password do not match any user in this service'
    },

    {
        testName: 'TC03 - Invalid password',
        username: 'standard_user',
        password: 'wrong_password',
        expectedResult: 'failure',
        errorMessage: 'Username and password do not match any user in this service'
    },

    {
        testName: 'TC04 - Invalid username and password',
        username: 'invalid_user',
        password: 'wrong_password',
        expectedResult: 'failure',
        errorMessage: 'Username and password do not match any user in this service'
    },

    {
        testName: 'TC05 - Locked out user',
        username: 'locked_out_user',
        password: 'secret_sauce',
        expectedResult: 'failure',
        errorMessage: 'Sorry, this user has been locked out.'
    },

    {
        testName: 'TC06 - Empty username',
        username: '',
        password: 'secret_sauce',
        expectedResult: 'failure',
        errorMessage: 'Username is required'
    },

    {
        testName: 'TC07 - Empty password',
        username: 'standard_user',
        password: '',
        expectedResult: 'failure',
        errorMessage: 'Password is required'
    },

    {
        testName: 'TC08 - Both fields empty',
        username: '',
        password: '',
        expectedResult: 'failure',
        errorMessage: 'Username is required'
    },

    {
        testName: 'TC09 - Problem user',
        username: 'problem_user',
        password: 'secret_sauce',
        expectedResult: 'success'
    },

    {
        testName: 'TC10 - Performance glitch user',
        username: 'performance_glitch_user',
        password: 'secret_sauce',
        expectedResult: 'success'
    },

    {
        testName: 'TC11 - Error user',
        username: 'error_user',
        password: 'secret_sauce',
        expectedResult: 'success'
    },

    {
        testName: 'TC12 - Visual user',
        username: 'visual_user',
        password: 'secret_sauce',
        expectedResult: 'success'
    }

];
