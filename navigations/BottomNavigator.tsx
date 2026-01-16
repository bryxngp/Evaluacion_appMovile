import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import GuardarScreen from '../screens/GuardarScreen';
import LeerScreen from '../screens/LeerScreen';
import EditarScreen from '../screens/EditarScreen';
import EliminarScreen from '../screens/ApiScreen';

const Tab = createBottomTabNavigator();

export default function BottomNavigator() {
    return (
        <Tab.Navigator>
            <Tab.Screen name="Registro" component={GuardarScreen} />
            <Tab.Screen name="Lista" component={LeerScreen} />
            <Tab.Screen name="Gestión" component={EditarScreen} />
            <Tab.Screen name="API" component={EliminarScreen} />
        </Tab.Navigator>
    );
}