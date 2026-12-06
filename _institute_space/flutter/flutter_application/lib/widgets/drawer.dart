import 'package:flutter/material.dart';
import 'package:flutter_application/constants.dart';
import 'package:go_router/go_router.dart';

class DrawerMenu extends StatelessWidget {
  final String route;
  const DrawerMenu(this.route, { super.key });

  @override
  Widget build(BuildContext context) {
    return ListView(
      children: [
        UserAccountsDrawerHeader(
          accountName: Text(user.name),
          accountEmail: Row(
            spacing: 4,
            children: [
              Icon(Icons.mail, color: Colors.white),
              Text(user.mail),
            ],
          ),
          currentAccountPicture: CircleAvatar(
            backgroundImage: NetworkImage(user.icon),
          ),
        ),
        Container(
          padding: EdgeInsets.symmetric(horizontal: 8),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              ...routes.entries.map((route) => TextButton.icon(
                style: TextButton.styleFrom(
                  alignment: Alignment.centerLeft,
                  backgroundColor: route.key == this.route ? Theme.of(context).colorScheme.secondaryContainer : null
                ),
                icon: Icon(route.value.icon),
                label: Text(route.value.label),
                onPressed: () {
                  Scaffold.of(context).closeDrawer();
                  context.go('/${route.key}');
                },
              ))
            ],
          ),
        ),
      ],
    );
  }
}