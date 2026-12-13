import { FunctionComponent } from 'preact';
import { AppBar, Toolbar, Avatar, Box } from '@mui/material';
import { CustomThemeProvider, useCustomTheme } from '../styles/CustomThemeContext';
import { CustomTypography } from './CustomTypography';
import { CustomSidebar } from './CustomSidebar';
import { NavbarProps } from '../interfaces/interface.navbar';

/**
 * @component CustomNavbar
 * @description Navigation bar: logo, sidebar menu (when `urlMenu` is given) and the signed-in user
 * with a logout action, or a login action when there is no user.
 * It does not fetch the session itself: `CustomLayout` passes `user`, `logout` and `isLoading`.
 *
 * @example
 * <CustomNavbar environment="production" user={user} logout={logout} isLoading={isLoading} urlMenu="/api/menu" />
 */
export const CustomNavbar: FunctionComponent<NavbarProps> = ({
  environment,
  user,
  logout,
  isLoading,
  urlMenu,
}) => {
  const theme = useCustomTheme();

  if (environment === 'development') {
    console.log('Navbar rendering in development mode.');
  }

  return (
    <CustomThemeProvider theme={theme}>
      <AppBar
        position="static"
        sx={{
          bgcolor: theme.palette.background.paper,
          boxShadow: theme.shadows[1],
        }}
      >
        <Toolbar>
          <img
            src="/logo.png"
            alt="Application Logo"
            style={{ width: 50, height: 50, cursor: 'pointer' }}
            onClick={() => (window.location.href = '/')}
          />
          {urlMenu && <CustomSidebar urlMenu={urlMenu} />}

          {!isLoading && (
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', ml: 'auto' }}>
              {user ? (
                <>
                  <CustomTypography variant="body1">
                    {`${user.name.charAt(0).toUpperCase() + user.name.slice(1)} / ${user.role.toUpperCase()}`}
                  </CustomTypography>
                  <Avatar
                    src={user.image}
                    alt={`${user.name} ${user.sname || ''}`}
                    sx={{
                      width: 40,
                      height: 40,
                      bgcolor: theme.palette.secondary.main,
                      color: theme.palette.secondary.contrastText,
                    }}
                  />
                  <CustomTypography
                    variant="button"
                    sx={{ cursor: 'pointer', textTransform: 'none' }}
                    onClick={logout}
                    data-testid="logout-button"
                  >
                    Salir
                  </CustomTypography>
                </>
              ) : (
                <CustomTypography
                  variant="button"
                  sx={{ cursor: 'pointer', textTransform: 'none' }}
                  onClick={() => (window.location.href = '/auth/login')}
                  data-testid="login-button"
                >
                  Iniciar Sesión
                </CustomTypography>
              )}
            </Box>
          )}
        </Toolbar>
      </AppBar>
    </CustomThemeProvider>
  );
};
